package com.prooffoundry.soundassist

import android.Manifest
import android.content.pm.PackageManager
import android.media.AudioManager
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import com.prooffoundry.soundassist.audio.VolumeController
import com.prooffoundry.soundassist.control.NotificationHelper
import com.prooffoundry.soundassist.ui.SoundAssistScreen
import com.prooffoundry.soundassist.ui.SoundAssistTheme

class MainActivity : ComponentActivity() {

    private val requestNotifications =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            if (granted) NotificationHelper.show(this)
        }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        volumeControlStream = AudioManager.STREAM_MUSIC
        val controller = VolumeController(this)
        setContent {
            SoundAssistTheme {
                SoundAssistScreen(controller = controller, activity = this)
            }
        }
        ensurePersistentNotification()
    }

    private fun ensurePersistentNotification() {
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
