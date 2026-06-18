package com.prooffoundry.soundassist.audio

import android.media.AudioManager

enum class SoundChannel(
    val streamType: Int,
    val emoji: String,
    val label: String,
    val note: String?
) {
    MEDIA(AudioManager.STREAM_MUSIC, "\uD83C\uDFB5", "Videos & Music", null),
    RING(AudioManager.STREAM_RING, "\u260E\uFE0F", "Phone Ring", null),
    ALERTS(AudioManager.STREAM_NOTIFICATION, "\uD83D\uDCAC", "Text Alerts", "Often linked to Phone Ring"),
    ALARM(AudioManager.STREAM_ALARM, "\u23F0", "Alarm", null),
    CALL(AudioManager.STREAM_VOICE_CALL, "\uD83D\uDCDE", "Phone Calls", "Best adjusted during a call")
}
