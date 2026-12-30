package com.junaidsolangi.solace;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** Timer notification, end-of-session alarm and friend alerts. */
public class N extends BroadcastReceiver {
    private static final int FLAGS = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
    private static final int TIMER = 7, END = 1, POLL = 0x4d, WATCH = 0x4e;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("solace", 0); }
    private static NotificationManager notes(Context c) { return c.getSystemService(NotificationManager.class); }
    private static AlarmManager alarms(Context c) { return c.getSystemService(AlarmManager.class); }

    static void channels(Context c) {
        notes(c).createNotificationChannel(new NotificationChannel("timer", "Focus timer", NotificationManager.IMPORTANCE_LOW));
        notes(c).createNotificationChannel(new NotificationChannel("done", "Reminders", NotificationManager.IMPORTANCE_HIGH));
    }

    private static Notification.Builder builder(Context c, String channel) {
        return new Notification.Builder(c, channel).setSmallIcon(R.drawable.ic_stat).setColor(0xFF2F5D3A)
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), FLAGS));
    }

    private static void show(Context c, int id, String title, String body) {
        channels(c);
        notes(c).notify(id, builder(c, "done").setContentTitle(title).setContentText(body).setAutoCancel(true).build());
    }

    private static PendingIntent action(Context c, int code, String name) {
        return PendingIntent.getBroadcast(c, code, new Intent(c, N.class).setAction(name), FLAGS);
    }

    private static void exact(Context c, long at, PendingIntent p) {
        AlarmManager am = alarms(c);
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
    }

    static void timer(Context c, String json) {
        try {
            channels(c);
            JSONObject j = new JSONObject(json);
            alarms(c).cancel(action(c, END, "end"));
            if (j.optInt("run") == 0) { notes(c).cancel(TIMER); return; }
            boolean paused = j.optInt("paused") == 1 || j.optBoolean("paused"), up = j.optInt("up") == 1;
            long end = (long) j.optDouble("end", 0), start = (long) j.optDouble("start", 0);
            int left = j.optInt("left");
            Notification.Builder b = builder(c, "timer").setContentTitle(j.optString("title", "Focus")).setOngoing(true)
                .setOnlyAlertOnce(true).setVisibility(Notification.VISIBILITY_PUBLIC);
            if (paused) b.setContentText(String.format(Locale.US, "Paused · %d:%02d left", left / 60, left % 60));
            else if (up) b.setWhen(start).setShowWhen(true).setUsesChronometer(true).setContentText("Focusing together");
            else {
                exact(c, end, action(c, END, "end"));
                b.setWhen(end).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true).setContentText("Time left");
            }
            b.addAction(new Notification.Action.Builder(null, paused ? "Resume" : "Pause", action(c, 2, "pause")).build());
            b.addAction(new Notification.Action.Builder(null, "Finish", PendingIntent.getActivity(c, 3,
                new Intent(c, MainActivity.class).putExtra("cmd", "finish").setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP), FLAGS)).build());
            notes(c).notify(TIMER, b.build());
        } catch (Exception ignored) { }
    }

    static void session(Context c, String json) {
        prefs(c).edit().putString("fs", json).apply();
        PendingIntent p = action(c, POLL, "poll");
        if (json.isEmpty()) { alarms(c).cancel(p); alarms(c).cancel(action(c, WATCH, "poll")); return; }
        alarms(c).setInexactRepeating(AlarmManager.RTC_WAKEUP, System.currentTimeMillis() + 300000L, 900000L, p);
    }

    static void roomwatch(Context c, long until) {
        prefs(c).edit().putLong("rw", until).apply();
        if (until > System.currentTimeMillis()) watch(c);
        else alarms(c).cancel(action(c, WATCH, "poll"));
    }

    private static void watch(Context c) { exact(c, System.currentTimeMillis() + 40000L, action(c, WATCH, "poll")); }

    static void wipe(Context c) {
        session(c, "");
        timer(c, "{\"run\":0}");
        notes(c).cancelAll();
        prefs(c).edit().clear().apply();
    }

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if ("pause".equals(a)) SolacePlugin.send("pause");
        else if ("end".equals(a)) show(c, 1001, "Session complete 🍎", "Come see what grew.");
        else if ("poll".equals(a)) {
            final PendingResult result = goAsync();
            new Thread(() -> {
                try { poll(c); } catch (Exception ignored) { }
                if (prefs(c).getLong("rw", 0) > System.currentTimeMillis()) watch(c);
                result.finish();
            }).start();
        }
    }

    private static String http(String method, String url, String key, String bearer, String body) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setRequestMethod(method);
        h.setConnectTimeout(4000);
        h.setReadTimeout(4000);
        h.setRequestProperty("apikey", key);
        h.setRequestProperty("Content-Type", "application/json");
        if (bearer != null) h.setRequestProperty("Authorization", "Bearer " + bearer);
        if (body != null) {
            h.setDoOutput(true);
            try (OutputStream o = h.getOutputStream()) { o.write(body.getBytes(StandardCharsets.UTF_8)); }
        }
        if (h.getResponseCode() >= 300) throw new java.io.IOException("http " + h.getResponseCode());
        StringBuilder s = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(h.getInputStream(), StandardCharsets.UTF_8))) {
            for (String line; (line = r.readLine()) != null; ) s.append(line);
        }
        return s.toString();
    }

    private static String name(String url, String key, String token, String id) throws Exception {
        JSONArray p = new JSONArray(http("GET", url + "/rest/v1/profiles?select=display_name&id=eq." + id, key, token, null));
        return p.length() > 0 ? p.getJSONObject(0).optString("display_name", "A friend") : "A friend";
    }

    private static void poll(Context c) throws Exception {
        SharedPreferences sp = prefs(c);
        String saved = sp.getString("fs", "");
        if (saved.isEmpty() || MainActivity.foreground) return;
        JSONObject s = new JSONObject(saved);
        String url = s.getString("url"), key = s.getString("key"), token = s.getString("at");
        long now = System.currentTimeMillis() / 1000;
        if (s.optDouble("exp", 0) < now + 60) {
            JSONObject t = new JSONObject(http("POST", url + "/auth/v1/token?grant_type=refresh_token", key, null,
                new JSONObject().put("refresh_token", s.getString("rt")).toString()));
            token = t.getString("access_token");
            s.put("at", token).put("rt", t.getString("refresh_token")).put("exp", now + t.optInt("expires_in", 3600));
            sp.edit().putString("fs", s.toString()).apply();
            SolacePlugin.sessionChanged(s.toString());
        }
        String uid = s.getString("uid");
        JSONArray cheers = new JSONArray(http("GET", url + "/rest/v1/cheers?select=id,kind,from_user&to_user=eq." + uid
            + "&read_at=is.null&order=created_at.desc&limit=5", key, token, null));
        if (cheers.length() > 0) {
            JSONObject x = cheers.getJSONObject(0);
            String id = x.optString("id");
            if (!id.equals(sp.getString("lastCheer", ""))) {
                String who = name(url, key, token, x.getString("from_user")), kind = x.optString("kind");
                if ("nudge".equals(kind)) show(c, 2001, who + " nudged you 👉", "Time to focus together?");
                else if ("joined".equals(kind)) show(c, 2001, who + " joined you 💪", "Keep going. You are not focusing alone.");
                else show(c, 2001, who + " cheered you on 🔥", "Keep growing, they believe in you.");
                sp.edit().putString("lastCheer", id).apply();
            }
        }
        JSONArray reqs = new JSONArray(http("POST", url + "/rest/v1/rpc/my_requests", key, token, "{}"));
        for (int i = 0; i < reqs.length(); i++) {
            JSONObject r = reqs.getJSONObject(i);
            if (!"in".equals(r.optString("direction"))) continue;
            String id = r.optString("id", r.optString("from_user", r.toString()));
            if (!id.equals(sp.getString("lastReqs", ""))) {
                String who = r.optString("display_name", "Someone");
                show(c, 2002, "New friend request 👋", who + " wants to be your friend on Solace.");
                sp.edit().putString("lastReqs", id).apply();
            }
            break;
        }
    }
}
