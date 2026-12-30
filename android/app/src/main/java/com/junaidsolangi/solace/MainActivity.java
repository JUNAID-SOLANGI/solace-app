package com.junaidsolangi.solace;

import android.content.Intent;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.LayerDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    static volatile boolean foreground;

    @Override
    protected void onCreate(Bundle saved) {
        registerPlugin(SolacePlugin.class);
        super.onCreate(saved);
        N.channels(this);
        fitSystemBars();
        if (bridge != null) bridge.getWebView().getSettings().setTextZoom(100);
        command(getIntent());
    }

    // Keeps the app between the status bar, the navigation bar and the keyboard, so screens look as designed.
    private void fitSystemBars() {
        View root = findViewById(android.R.id.content);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), root);
        bars.setAppearanceLightStatusBars(true);
        bars.setAppearanceLightNavigationBars(true);
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, all) -> {
            Insets s = all.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            Insets ime = all.getInsets(WindowInsetsCompat.Type.ime());
            LayerDrawable bg = new LayerDrawable(new android.graphics.drawable.Drawable[] {
                new ColorDrawable(getColor(R.color.sky)), new ColorDrawable(getColor(R.color.grass)) });
            bg.setLayerGravity(1, Gravity.BOTTOM | Gravity.FILL_HORIZONTAL);
            bg.setLayerHeight(1, s.bottom);
            v.setBackground(bg);
            v.setPadding(s.left, s.top, s.right, Math.max(s.bottom, ime.bottom));
            return WindowInsetsCompat.CONSUMED;
        });
    }

    @Override
    public void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        command(i);
    }

    private void command(Intent i) {
        String c = i == null ? null : i.getStringExtra("cmd");
        if (c == null) return;
        i.removeExtra("cmd");
        SolacePlugin.send(c);
    }

    @Override public void onResume() { super.onResume(); foreground = true; }
    @Override public void onPause() { foreground = false; super.onPause(); }
}
