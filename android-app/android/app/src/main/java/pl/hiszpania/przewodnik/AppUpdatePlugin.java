package pl.hiszpania.przewodnik;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import pl.hiszpania.przewodnik.update.AppUpdater;

/** Numer wersji i okno aktualizacji dla zakładki Info (www/app.js). */
@CapacitorPlugin(name = "AppUpdate")
public class AppUpdatePlugin extends Plugin {
    @PluginMethod
    public void version(PluginCall call) {
        call.resolve(new JSObject().put("version", AppUpdater.installedVersion(getContext())));
    }

    @PluginMethod
    public void open(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            ((MainActivity) getActivity()).openUpdates();
            call.resolve();
        });
    }
}
