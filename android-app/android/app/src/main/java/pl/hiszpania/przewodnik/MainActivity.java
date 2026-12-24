package pl.hiszpania.przewodnik;

import android.os.Bundle;
import android.view.View;
import com.getcapacitor.BridgeActivity;
import pl.hiszpania.przewodnik.update.UpdateDialogs;
import pl.hiszpania.przewodnik.update.UpdateTexts;

public class MainActivity extends BridgeActivity {
    private UpdateDialogs updates;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Wtyczki lokalne trzeba zarejestrować przed super.onCreate().
        registerPlugin(AppUpdatePlugin.class);
        AppSplash.show(this);
        super.onCreate(savedInstanceState);
        updates = new UpdateDialogs(this, new UpdateTexts(true));
        hideSystemBars();
    }

    @Override
    public void onDestroy() {
        updates.detach();
        super.onDestroy();
    }

    /** Przycisk „Aktualizacje” w zakładce Info. */
    void openUpdates() {
        updates.open();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemBars();
        }
    }

    private void hideSystemBars() {
        View decor = getWindow().getDecorView();
        decor.setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
        );
    }
}