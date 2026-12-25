package pl.hiszpania.przewodnik;

import android.content.SharedPreferences;
import android.os.Bundle;
import android.view.View;
import com.getcapacitor.BridgeActivity;
import pl.hiszpania.przewodnik.update.UpdateDialogs;
import pl.hiszpania.przewodnik.update.UpdateTexts;

public class MainActivity extends BridgeActivity {
    private static final String LANGUAGE = "language";

    private UpdateDialogs updates;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Wtyczki lokalne trzeba zarejestrować przed super.onCreate().
        registerPlugin(AppUpdatePlugin.class);
        AppSplash.show(this);
        super.onCreate(savedInstanceState);
        RestoredLanguage.correct(this);
        updates = new UpdateDialogs(this, texts());
        hideSystemBars();
    }

    @Override
    public void onDestroy() {
        updates.detach();
        super.onDestroy();
    }

    /** Język okien aktualizacji: wybrany w zakładce Info, a domyślnie taki jak w telefonie. */
    private UpdateTexts texts() {
        String choice = settings().getString(LANGUAGE, "system");
        return "system".equals(choice) ? UpdateTexts.auto() : new UpdateTexts("pl".equals(choice));
    }

    private SharedPreferences settings() {
        return getSharedPreferences("settings", MODE_PRIVATE);
    }

    /** Strona zgłasza wybór przy starcie i po zmianie. */
    void setLanguage(String choice) {
        if (choice.equals(settings().getString(LANGUAGE, "system"))) return;
        settings().edit().putString(LANGUAGE, choice).apply();
        updates.setTexts(texts());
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