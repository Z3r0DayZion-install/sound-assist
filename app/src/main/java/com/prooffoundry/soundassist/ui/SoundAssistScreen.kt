package com.prooffoundry.soundassist.ui

import android.app.Activity
import android.content.Intent
import android.database.ContentObserver
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.MutableState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.prooffoundry.soundassist.audio.ChannelState
import com.prooffoundry.soundassist.audio.Preset
import com.prooffoundry.soundassist.audio.SoundActionReceipt
import com.prooffoundry.soundassist.audio.SoundChannel
import com.prooffoundry.soundassist.audio.TestSound
import com.prooffoundry.soundassist.audio.VolumeController
import com.prooffoundry.soundassist.control.NotificationHelper
import com.prooffoundry.soundassist.data.SettingsStore
import kotlinx.coroutines.delay
import kotlin.math.abs
import kotlin.math.roundToInt

private val canonicalModes = listOf(Preset.NORMAL_DAY, Preset.HEAR_CALLS, Preset.BEDTIME, Preset.APPOINTMENT)

private fun channelColor(channel: SoundChannel): Color = when (channel) {
    SoundChannel.MEDIA -> SkyCyan
    SoundChannel.RING -> ProofTeal
    SoundChannel.ALERTS -> SunGold
    SoundChannel.ALARM -> SunOrange
    SoundChannel.CALL -> ReceiptWhite
}

private fun matchingMode(states: List<ChannelState>): Preset? =
    canonicalModes.firstOrNull { preset ->
        preset.targets.all { (channel, pct) ->
            val current = states.firstOrNull { it.channel == channel }?.percent ?: return@all false
            abs(current - pct) <= 4
        }
    }

@Composable
fun SoundAssistScreen(
    controller: VolumeController,
    activity: Activity?,
    settings: SettingsStore,
    showVolumeMenu: MutableState<Boolean>,
    volumeTick: Int
) {
    val context = LocalContext.current
    var refresh by remember { mutableIntStateOf(0) }
    var blockedMessage by remember { mutableStateOf<String?>(null) }
    var persistentControls by remember { mutableStateOf(settings.persistentControls) }
    var showMenuOnVolume by remember { mutableStateOf(settings.showMenuOnVolume) }

    val states: List<ChannelState> = remember(refresh) { controller.snapshot() }
    val mediaPercent = states.firstOrNull { it.channel == SoundChannel.MEDIA }?.percent ?: 0
    val activeMode = remember(refresh) { matchingMode(states) }
    var mediaSlider by remember(refresh) { mutableFloatStateOf(mediaPercent.toFloat()) }

    var receipt by remember { mutableStateOf<SoundActionReceipt?>(null) }

    DisposableEffect(Unit) {
        val observer = object : ContentObserver(Handler(Looper.getMainLooper())) {
            override fun onChange(selfChange: Boolean) {
                refresh++
            }
        }
        context.contentResolver.registerContentObserver(
            Settings.System.CONTENT_URI, true, observer
        )
        onDispose { context.contentResolver.unregisterContentObserver(observer) }
    }

    fun runAction(block: () -> Boolean) {
        val ok = block()
        if (!ok) {
            blockedMessage =
                "To fully silence Ring or Alerts, allow Do Not Disturb access for Sound Assist."
        }
        refresh++
    }

    Box(modifier = Modifier.fillMaxSize().background(FoundryBlack)) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 20.dp)
        ) {
            // ---- Hero ----
            Card(
                colors = CardDefaults.cardColors(containerColor = IronGray),
                shape = RoundedCornerShape(28.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(Modifier.padding(horizontal = 24.dp, vertical = 26.dp)) {
                    Text(
                        text = "Sound Assist",
                        color = ProofTeal,
                        fontSize = 30.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Fix confusing phone volume fast.",
                        color = ReceiptWhite.copy(alpha = 0.7f),
                        fontSize = 15.sp
                    )
                    if (activeMode != null) {
                        Spacer(Modifier.height(16.dp))
                        ModeChip(activeMode)
                    }
                    Spacer(Modifier.height(28.dp))
                    Text(
                        text = "${mediaSlider.roundToInt()}%",
                        color = ReceiptWhite,
                        fontSize = 74.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        text = "Videos & Music",
                        color = ReceiptWhite.copy(alpha = 0.7f),
                        fontSize = 16.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                    Spacer(Modifier.height(22.dp))
                    VolumeSlider(
                        value = mediaSlider,
                        onValueChange = { mediaSlider = it },
                        onValueChangeFinished = {
                            runAction { controller.setPercent(SoundChannel.MEDIA, mediaSlider.roundToInt()) }
                        }
                    )
                    Spacer(Modifier.height(4.dp))
                }
            }

            // ---- Quiet Now ----
            Spacer(Modifier.height(16.dp))
            Button(
                onClick = {
                    receipt = controller.quietNow()
                    refresh++
                },
                shape = RoundedCornerShape(20.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = WarningRed,
                    contentColor = ReceiptWhite
                ),
                contentPadding = PaddingValues(horizontal = 20.dp, vertical = 14.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(
                        text = "\uD83D\uDD07  Quiet Now",
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Turns down loud videos. Calls and alarms stay on.",
                        fontSize = 14.sp,
                        color = ReceiptWhite.copy(alpha = 0.8f)
                    )
                }
            }

            // ---- Receipt card ----
            receipt?.let { rcp ->
                Spacer(Modifier.height(14.dp))
                Card(
                    colors = CardDefaults.cardColors(containerColor = IronGray),
                    shape = RoundedCornerShape(20.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(Modifier.padding(20.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = "\u2705  Quiet Now applied",
                                color = ReceiptWhite,
                                fontSize = 18.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.weight(1f)
                            )
                        }
                        Spacer(Modifier.height(12.dp))
                        rcp.changes.forEach { change ->
                            val pctText = if (change.changed) {
                                "${change.beforePercent}% \u2192 ${change.afterPercent}%"
                            } else {
                                "unchanged"
                            }
                            Row(
                                modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = change.label,
                                    color = ReceiptWhite.copy(alpha = 0.8f),
                                    fontSize = 15.sp
                                )
                                Text(
                                    text = pctText,
                                    color = if (change.changed) WarningRed else ReceiptWhite.copy(alpha = 0.5f),
                                    fontSize = 15.sp,
                                    fontWeight = if (change.changed) FontWeight.Bold else FontWeight.Normal
                                )
                            }
                        }
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = rcp.message,
                            color = ReceiptWhite.copy(alpha = 0.6f),
                            fontSize = 13.sp
                        )
                        Spacer(Modifier.height(14.dp))
                        OutlinedButton(
                            onClick = {
                                runAction { controller.setPercent(SoundChannel.MEDIA, rcp.mediaBeforePercent) }
                                receipt = null
                            },
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("Undo  \u2190  back to ${rcp.mediaBeforePercent}%", color = ReceiptWhite, fontSize = 16.sp)
                        }
                    }
                }
            }

            // ---- Canonical modes ----
            Spacer(Modifier.height(20.dp))
            Text(
                text = "Tap a mode to set everything at once",
                color = ReceiptWhite.copy(alpha = 0.7f),
                fontSize = 15.sp
            )
            Spacer(Modifier.height(12.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                ModeButton(canonicalModes[0], activeMode == canonicalModes[0]) {
                    runAction { controller.applyPreset(canonicalModes[0]) }
                }
                ModeButton(canonicalModes[1], activeMode == canonicalModes[1]) {
                    runAction { controller.applyPreset(canonicalModes[1]) }
                }
            }
            Spacer(Modifier.height(12.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                ModeButton(canonicalModes[2], activeMode == canonicalModes[2]) {
                    runAction { controller.applyPreset(canonicalModes[2]) }
                }
                ModeButton(canonicalModes[3], activeMode == canonicalModes[3]) {
                    runAction { controller.applyPreset(canonicalModes[3]) }
                }
            }

            // ---- Secondary channels (compact) ----
            Spacer(Modifier.height(22.dp))
            Text(
                text = "Fine-tune",
                color = ReceiptWhite,
                fontSize = 18.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.height(10.dp))
            states.filter { it.channel != SoundChannel.MEDIA }.forEach { state ->
                CompactChannelRow(
                    state = state,
                    onMinus = { runAction { controller.step(state.channel, up = false) } },
                    onPlus = { runAction { controller.step(state.channel, up = true) } }
                )
                Spacer(Modifier.height(10.dp))
            }

            blockedMessage?.let { message ->
                Spacer(Modifier.height(4.dp))
                Card(
                    colors = CardDefaults.cardColors(containerColor = WarningRed.copy(alpha = 0.18f)),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(Modifier.padding(16.dp)) {
                        Text(message, color = ReceiptWhite, fontSize = 16.sp)
                        Spacer(Modifier.height(10.dp))
                        OutlinedButton(onClick = {
                            context.startActivity(
                                Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS)
                                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            )
                        }) {
                            Text("Allow Do Not Disturb access")
                        }
                    }
                }
            }

            // ---- Quick modes (toggles) ----
            Spacer(Modifier.height(22.dp))
            Text(
                text = "Quick modes",
                color = ReceiptWhite,
                fontSize = 18.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.height(12.dp))
            Card(
                colors = CardDefaults.cardColors(containerColor = IronGray),
                shape = RoundedCornerShape(20.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(Modifier.padding(horizontal = 16.dp, vertical = 4.dp)) {
                    ToggleRow(
                        title = "Show persistent controls",
                        subtitle = "Keep a notification with Quiet Now and Hear Calls buttons.",
                        checked = persistentControls,
                        onCheckedChange = { on ->
                            persistentControls = on
                            settings.persistentControls = on
                            if (on) NotificationHelper.show(context) else NotificationHelper.cancel(context)
                        }
                    )
                    ToggleRow(
                        title = "Show menu when volume buttons are pressed",
                        subtitle = "While Sound Assist is open, the quick menu pops up on volume press.",
                        checked = showMenuOnVolume,
                        onCheckedChange = { on ->
                            showMenuOnVolume = on
                            settings.showMenuOnVolume = on
                        }
                    )
                }
            }

            Spacer(Modifier.height(20.dp))
            Button(
                onClick = {
                    SoundChannel.entries.forEachIndexed { index, channel ->
                        Handler(Looper.getMainLooper()).postDelayed(
                            { TestSound.play(channel, durationMs = 500) },
                            index * 800L
                        )
                    }
                },
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = ProofTeal,
                    contentColor = FoundryBlack
                ),
                modifier = Modifier.fillMaxWidth().height(60.dp)
            ) {
                Text("Test all sounds", fontSize = 19.sp, fontWeight = FontWeight.Bold)
            }
            Spacer(Modifier.height(10.dp))
            OutlinedButton(
                onClick = { activity?.finish() },
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth().height(60.dp)
            ) {
                Text("Done", fontSize = 19.sp, fontWeight = FontWeight.Bold, color = ReceiptWhite)
            }
            Spacer(Modifier.height(8.dp))
            Text(
                text = "by The Proof Foundry",
                color = ReceiptWhite.copy(alpha = 0.5f),
                fontSize = 13.sp,
                modifier = Modifier.fillMaxWidth(),
                textAlign = TextAlign.Center
            )
            Spacer(Modifier.height(16.dp))
        }

        if (showVolumeMenu.value) {
            VolumeMenuSheet(
                controller = controller,
                refresh = refresh + volumeTick,
                onQuietNow = {
                    receipt = controller.quietNow()
                    refresh++
                },
                onHearCalls = { runAction { controller.applyPreset(Preset.HEAR_CALLS) } },
                onBedtime = { runAction { controller.applyPreset(Preset.BEDTIME) } },
                onDismiss = { showVolumeMenu.value = false }
            )
            LaunchedEffect(volumeTick) {
                delay(3000)
                showVolumeMenu.value = false
            }
        }
    }
}

@OptIn(androidx.compose.material3.ExperimentalMaterial3Api::class)
@Composable
private fun VolumeSlider(
    value: Float,
    onValueChange: (Float) -> Unit,
    onValueChangeFinished: () -> Unit
) {
    Slider(
        value = value,
        onValueChange = onValueChange,
        onValueChangeFinished = onValueChangeFinished,
        valueRange = 0f..100f,
        modifier = Modifier.height(40.dp),
        track = { state ->
            val fraction = (state.value / 100f).coerceIn(0f, 1f)
            Canvas(Modifier.fillMaxWidth().height(16.dp)) {
                val h = size.height
                val r = h / 2f
                drawRoundRect(
                    color = FoundryBlack,
                    cornerRadius = CornerRadius(r, r)
                )
                val activeW = (size.width * fraction)
                if (activeW > 0f) {
                    drawRoundRect(
                        color = ProofTeal,
                        topLeft = Offset(0f, 0f),
                        size = Size(activeW.coerceAtLeast(h), h),
                        cornerRadius = CornerRadius(r, r)
                    )
                }
            }
        },
        thumb = {
            Box(
                modifier = Modifier
                    .size(28.dp)
                    .clip(CircleShape)
                    .background(ReceiptWhite)
                    .border(3.dp, ProofTeal, CircleShape)
            )
        }
    )
}

@Composable
private fun ModeChip(mode: Preset) {
    Row(
        modifier = Modifier
            .border(1.dp, ProofTeal, RoundedCornerShape(50))
            .padding(horizontal = 14.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(text = "${mode.emoji}  ${mode.label} mode", color = ProofTeal, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
private fun RowScope.ModeButton(mode: Preset, active: Boolean, onClick: () -> Unit) {
    Button(
        onClick = onClick,
        shape = RoundedCornerShape(18.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = if (active) ProofTeal else IronGray,
            contentColor = if (active) FoundryBlack else ReceiptWhite
        ),
        contentPadding = PaddingValues(horizontal = 8.dp),
        modifier = Modifier.weight(1f).height(64.dp)
    ) {
        Text(text = mode.emoji, fontSize = 18.sp)
        Spacer(Modifier.width(8.dp))
        Text(
            text = mode.label,
            fontSize = 16.sp,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            softWrap = false
        )
    }
}

@Composable
private fun CompactChannelRow(
    state: ChannelState,
    onMinus: () -> Unit,
    onPlus: () -> Unit
) {
    val accent = channelColor(state.channel)
    Card(
        colors = CardDefaults.cardColors(containerColor = IronGray),
        shape = RoundedCornerShape(16.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(Modifier.weight(1f)) {
                Text(
                    text = state.channel.label,
                    color = ReceiptWhite,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    softWrap = false
                )
                state.channel.note?.let {
                    Text(
                        text = it,
                        color = ReceiptWhite.copy(alpha = 0.5f),
                        fontSize = 12.sp,
                        lineHeight = 15.sp,
                        maxLines = 2
                    )
                }
            }
            Spacer(Modifier.width(8.dp))
            Text(
                text = "${state.percent}%",
                color = accent,
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold,
                textAlign = TextAlign.End,
                modifier = Modifier.width(48.dp)
            )
            Spacer(Modifier.width(10.dp))
            StepButton("\u2212", onMinus)
            Spacer(Modifier.width(8.dp))
            StepButton("+", onPlus)
        }
    }
}

@Composable
private fun StepButton(symbol: String, onClick: () -> Unit) {
    Button(
        onClick = onClick,
        shape = CircleShape,
        contentPadding = PaddingValues(0.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = FoundryBlack,
            contentColor = ReceiptWhite
        ),
        modifier = Modifier.size(42.dp)
    ) {
        Text(symbol, fontSize = 22.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun ToggleRow(
    title: String,
    subtitle: String,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit
) {
    Row(
        modifier = Modifier.fillMaxWidth().padding(vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Column(Modifier.weight(1f)) {
            Text(text = title, color = ReceiptWhite, fontSize = 17.sp, fontWeight = FontWeight.SemiBold)
            Text(text = subtitle, color = ReceiptWhite.copy(alpha = 0.55f), fontSize = 13.sp)
        }
        Spacer(Modifier.width(12.dp))
        Switch(
            checked = checked,
            onCheckedChange = onCheckedChange,
            colors = SwitchDefaults.colors(
                checkedThumbColor = FoundryBlack,
                checkedTrackColor = ProofTeal,
                uncheckedThumbColor = ReceiptWhite,
                uncheckedTrackColor = IronGray
            )
        )
    }
}
