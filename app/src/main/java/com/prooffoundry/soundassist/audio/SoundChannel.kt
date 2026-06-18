package com.prooffoundry.soundassist.audio

import android.media.AudioManager

enum class SoundChannel(
    val streamType: Int,
    val emoji: String,
    val label: String,
    val note: String?
) {
    MEDIA(AudioManager.STREAM_MUSIC, "\uD83C\uDFB5", "Videos & Music", "YouTube, websites, games, music"),
    RING(AudioManager.STREAM_RING, "\u260E\uFE0F", "Phone Ring", "How loud the phone rings"),
    ALERTS(AudioManager.STREAM_NOTIFICATION, "\uD83D\uDCAC", "Messages & Alerts", "Messages and app dings"),
    ALARM(AudioManager.STREAM_ALARM, "\u23F0", "Alarm", "Wake-up alarms stay safe"),
    CALL(AudioManager.STREAM_VOICE_CALL, "\uD83D\uDCDE", "Phone Calls", "Best adjusted during a call")
}
