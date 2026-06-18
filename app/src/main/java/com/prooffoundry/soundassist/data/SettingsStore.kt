package com.prooffoundry.soundassist.data

import android.content.Context

class SettingsStore(context: Context) {

    private val prefs =
        context.applicationContext.getSharedPreferences("sound_assist_settings", Context.MODE_PRIVATE)

    var persistentControls: Boolean
        get() = prefs.getBoolean(KEY_PERSISTENT, true)
        set(value) { prefs.edit().putBoolean(KEY_PERSISTENT, value).apply() }

    var showMenuOnVolume: Boolean
        get() = prefs.getBoolean(KEY_MENU_ON_VOLUME, false)
        set(value) { prefs.edit().putBoolean(KEY_MENU_ON_VOLUME, value).apply() }

    companion object {
        private const val KEY_PERSISTENT = "persistent_controls"
        private const val KEY_MENU_ON_VOLUME = "show_menu_on_volume"
    }
}
