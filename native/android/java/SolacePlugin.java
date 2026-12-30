package com.junaidsolangi.solace;

import android.content.Context;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** The calls the web app makes for Android-only features. */
@CapacitorPlugin(name = "Solace")
public class SolacePlugin extends Plugin {
    private static SolacePlugin live;
    private static String waiting;

    @Override public void load() { live = this; if (waiting != null) { send(waiting); waiting = null; } }
    @Override protected void handleOnDestroy() { if (live == this) live = null; }

    static void send(String cmd) {
        if (live == null) { waiting = cmd; return; }
        JSObject o = new JSObject();
        o.put("cmd", cmd.replaceAll("[^a-z]", ""));
        live.notifyListeners("cmd", o, true);
    }

    static void sessionChanged(String json) {
        if (live == null) return;
        JSObject o = new JSObject();
        o.put("json", json);
        live.notifyListeners("session", o, true);
    }

    @PluginMethod public void ready(PluginCall call) {
        JSObject o = new JSObject();
        o.put("session", N.prefs(getContext()).getString("fs", ""));
        call.resolve(o);
    }

    @PluginMethod public void timer(PluginCall call) { N.timer(getContext(), call.getString("json", "{}")); call.resolve(); }

    @PluginMethod public void snap(PluginCall call) {
        N.prefs(getContext()).edit().putString("snap", call.getString("json", "{}")).apply();
        Wb.all(getContext());
        call.resolve();
    }

    @PluginMethod public void session(PluginCall call) { N.session(getContext(), call.getString("json", "")); call.resolve(); }

    @PluginMethod public void roomwatch(PluginCall call) {
        Double until = call.getDouble("until", 0d);
        N.roomwatch(getContext(), until == null ? 0 : until.longValue());
        call.resolve();
    }

    @PluginMethod public void wipe(PluginCall call) {
        Context c = getContext();
        N.wipe(c);
        Wb.all(c);
        call.resolve();
    }
}
