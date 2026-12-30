package com.junaidsolangi.solace;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;

/** The two home screen widgets. */
public class Wb extends AppWidgetProvider {
    boolean week() { return false; }

    static void all(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] a = m.getAppWidgetIds(new ComponentName(c, W1.class)), b = m.getAppWidgetIds(new ComponentName(c, W2.class));
        if (a.length > 0) new W1().onUpdate(c, m, a);
        if (b.length > 0) new W2().onUpdate(c, m, b);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        JSONObject s;
        try { s = new JSONObject(N.prefs(c).getString("snap", "{}")); } catch (Exception e) { s = new JSONObject(); }
        PendingIntent open = PendingIntent.getActivity(c, 9, new Intent(c, MainActivity.class),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        for (int id : ids) {
            RemoteViews r;
            if (!week()) {
                r = new RemoteViews(c.getPackageName(), R.layout.w_small);
                int today = s.optInt("today"), goal = Math.max(1, s.optInt("goal", 60));
                r.setTextViewText(R.id.t_stage, today >= goal ? "Goal reached 🌳" : today * 2 > goal ? "Growing 🌿" : "Sprout 🌱");
                r.setTextViewText(R.id.t_min, today >= 60 ? (today / 60) + "h " + (today % 60) + "m" : today + "m");
                r.setProgressBar(R.id.t_bar, 100, Math.min(100, today * 100 / goal), false);
                r.setTextViewText(R.id.t_sub, "🔥 " + s.optInt("streak") + " day streak");
            } else {
                r = new RemoteViews(c.getPackageName(), R.layout.w_week);
                JSONArray w = s.optJSONArray("week");
                int max = 30, total = 0;
                int[] v = new int[7];
                for (int i = 0; i < 7; i++) { v[i] = w == null ? 0 : w.optInt(i); max = Math.max(max, v[i]); }
                StringBuilder bars = new StringBuilder(), days = new StringBuilder();
                String blocks = "▁▂▃▄▅▆▇█", letters = "MTWTFSS";
                for (int i = 0; i < 7; i++) {
                    bars.append(blocks.charAt(Math.min(7, v[i] * 7 / max))).append("  ");
                    days.append(letters.charAt(i)).append("  ");
                    total += v[i];
                }
                r.setTextViewText(R.id.t_bars, bars.toString().trim());
                r.setTextViewText(R.id.t_days, days.toString().trim());
                r.setTextViewText(R.id.t_wk, "This week " + (total / 60) + "h " + (total % 60) + "m");
                r.setTextViewText(R.id.t_mo, "This month " + (s.optInt("month") / 60) + "h · " + s.optInt("monthSessions") + " sessions · 🔥 " + s.optInt("streak"));
            }
            r.setOnClickPendingIntent(R.id.root, open);
            m.updateAppWidget(id, r);
        }
    }
}
