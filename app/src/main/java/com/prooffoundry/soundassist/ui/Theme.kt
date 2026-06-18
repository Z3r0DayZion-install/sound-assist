package com.prooffoundry.soundassist.ui

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val FoundryBlack = Color(0xFF0B0F14)
val IronGray = Color(0xFF1C232B)
val ProofTeal = Color(0xFF00D1B2)
val ReceiptWhite = Color(0xFFF4F7F8)
val SkyCyan = Color(0xFF45C8FF)
val SunGold = Color(0xFFFFE27A)
val SunOrange = Color(0xFFFF9F43)
val WarningRed = Color(0xFFE5484D)

private val SoundAssistColors = darkColorScheme(
    primary = ProofTeal,
    onPrimary = FoundryBlack,
    secondary = SkyCyan,
    background = FoundryBlack,
    onBackground = ReceiptWhite,
    surface = IronGray,
    onSurface = ReceiptWhite,
    error = WarningRed
)

@Composable
fun SoundAssistTheme(content: @Composable () -> Unit) {
    @Suppress("UNUSED_EXPRESSION")
    isSystemInDarkTheme()
    MaterialTheme(
        colorScheme = SoundAssistColors,
        content = content
    )
}
