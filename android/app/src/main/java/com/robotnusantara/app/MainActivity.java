package com.robotnusantara.app;

import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applySystemBarSettings();
    }

    @Override
    protected void onPostCreate(Bundle savedInstanceState) {
        super.onPostCreate(savedInstanceState);
        applySystemBarSettings();
    }

    @Override
    public void onResume() {
        super.onResume();
        applySystemBarSettings();
    }

    private void applySystemBarSettings() {
        Window window = getWindow();
        View decorView = window.getDecorView();

        // Disable edge-to-edge — content should NOT draw behind system bars
        WindowCompat.setDecorFitsSystemWindows(window, true);

        // Set system bar colors to match app theme
        window.setStatusBarColor(0xFF0F172A);
        window.setNavigationBarColor(0xFF0F172A);

        // Light icons on dark bars
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(window, decorView);
        controller.setAppearanceLightStatusBars(false);
        controller.setAppearanceLightNavigationBars(false);

        // Clear any fullscreen flags
        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS);
        window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_NAVIGATION);
    }
}
