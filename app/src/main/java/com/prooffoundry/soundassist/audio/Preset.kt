package com.prooffoundry.soundassist.audio

enum class Preset(
    val label: String,
    val emoji: String,
    val targets: Map<SoundChannel, Int>
) {
    NORMAL_DAY(
        "Normal Day", "\uD83D\uDD06",
        mapOf(
            SoundChannel.MEDIA to 40,
            SoundChannel.RING to 75,
            SoundChannel.ALERTS to 55,
            SoundChannel.ALARM to 80,
            SoundChannel.CALL to 70
        )
    ),
    HEAR_CALLS(
        "Hear Calls", "\uD83D\uDCDE",
        mapOf(
            SoundChannel.MEDIA to 30,
            SoundChannel.RING to 95,
            SoundChannel.ALERTS to 75,
            SoundChannel.ALARM to 80,
            SoundChannel.CALL to 90
        )
    ),
    BEDTIME(
        "Bedtime", "\uD83C\uDF19",
        mapOf(
            SoundChannel.MEDIA to 10,
            SoundChannel.RING to 20,
            SoundChannel.ALERTS to 10,
            SoundChannel.ALARM to 90,
            SoundChannel.CALL to 50
        )
    ),
    APPOINTMENT(
        "Appointment", "\uD83D\uDCC5",
        mapOf(
            SoundChannel.MEDIA to 25,
            SoundChannel.RING to 90,
            SoundChannel.ALERTS to 80,
            SoundChannel.ALARM to 80,
            SoundChannel.CALL to 60
        )
    )
}
