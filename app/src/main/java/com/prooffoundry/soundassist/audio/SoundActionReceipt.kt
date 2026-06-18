package com.prooffoundry.soundassist.audio

data class SoundChange(
    val label: String,
    val beforePercent: Int?,
    val afterPercent: Int?,
    val changed: Boolean
)

data class SoundActionReceipt(
    val action: String,
    val timestampMillis: Long,
    val changes: List<SoundChange>,
    val message: String,
    val mediaBeforePercent: Int
)
