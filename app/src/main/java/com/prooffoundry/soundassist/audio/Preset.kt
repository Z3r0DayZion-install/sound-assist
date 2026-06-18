package com.prooffoundry.soundassist.audio

enum class Preset(
    val label: String,
    val emoji: String,
    val targets: Map<SoundChannel, Int>
) {
    NORMAL(
        "Normal", "\uD83D\uDD06",
        mapOf(
            SoundChannel.MEDIA to 60,
            SoundChannel.RING to 70,
            SoundChannel.ALERTS to 70,
            SoundChannel.ALARM to 80,
            SoundChannel.CALL to 70
        )
    ),
    LOUD(
        "Loud", "\uD83D\uDCE2",
        mapOf(
            SoundChannel.MEDIA to 100,
            SoundChannel.RING to 100,
            SoundChannel.ALERTS to 100,
            SoundChannel.ALARM to 100,
            SoundChannel.CALL to 90
        )
    ),
    BEDTIME(
        "Bedtime", "\uD83C\uDF19",
        mapOf(
            SoundChannel.MEDIA to 15,
            SoundChannel.RING to 0,
            SoundChannel.ALERTS to 0,
            SoundChannel.ALARM to 80,
            SoundChannel.CALL to 50
        )
    ),
    APPOINTMENTS(
        "Appointments", "\uD83D\uDCC5",
        mapOf(
            SoundChannel.MEDIA to 0,
            SoundChannel.RING to 0,
            SoundChannel.ALERTS to 0,
            SoundChannel.ALARM to 70,
            SoundChannel.CALL to 60
        )
    ),
    SILENT_EXCEPT_ALARM(
        "Silent except alarm", "\uD83D\uDD15",
        mapOf(
            SoundChannel.MEDIA to 0,
            SoundChannel.RING to 0,
            SoundChannel.ALERTS to 0,
            SoundChannel.ALARM to 80,
            SoundChannel.CALL to 50
        )
    )
}
