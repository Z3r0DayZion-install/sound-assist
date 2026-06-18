package com.prooffoundry.soundassist

import android.Manifest
import android.content.pm.PackageManager
import android.media.AudioManager
import android.os.Build
import android.os.Bundle
import android.view.KeyEvent
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.core.content.ContextCompat
import com.prooffoundry.soundassist.audio.SoundChannel
import com.prooffoundry.soundassist.audio.VolumeController
import com.prooffoundry.soundassist.control.NotificationHelper
import com.prooffoundry.soundassist.data.SettingsStore
import com.prooffoundry.soundassist.ui.SoundAssistScreen
import com.prooffoundry.soundassist.ui.SoundAssistTheme

class MainActivity : ComponentActivity() {

    private lateinit var controller: VolumeController
    private lateinit var settings: SettingsStore
    private val showVolumeMenu = mutableStateOf(false)
    private val volumeTick = mutableIntStateOf(0)

    private val requestNotifications =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            if (granted && settings.persistentControls) NotificationHelper.show(this)
        }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        volumeControlStream = AudioManager.STREAM_MUSIC
        controller = VolumeController(this)
        settings = SettingsStore(this)
        setContent {
            SoundAssistTheme {
                SoundAssistScreen(
                    controller = controller,
                    activity = this,
                    settings = settings,
                    showVolumeMenu = showVolumeMenu,
                    volumeTick = volumeTick.intValue
                )
            }
        }
        ensurePersistentNotification()
    }

    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        val isVolumeKey =
            keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN
        if (isVolumeKey && settings.showMenuOnVolume) {
            controller.step(SoundChannel.MEDIA, up = keyCode == KeyEvent.KEYCODE_VOLUME_UP)
            volumeTick.intValue += 1
            showVolumeMenu.value = true
            return true
        }
        return super.onKeyDown(keyCode, event)
    }

    private fun ensurePersistentNotification() {
        if (!settings.persistentControls) return
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this, Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (granted) {
                NotificationHelper.show(this)
            } else {
                requestNotifications.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        } else {
            NotificationHelper.show(this)
        }
    }
}
