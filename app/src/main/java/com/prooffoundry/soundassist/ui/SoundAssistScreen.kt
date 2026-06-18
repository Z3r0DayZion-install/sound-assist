package com.prooffoundry.soundassist.ui

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.database.ContentObserver
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.MutableState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.prooffoundry.soundassist.audio.ChannelState
import com.prooffoundry.soundassist.audio.Preset
import com.prooffoundry.soundassist.audio.SoundChannel
import com.prooffoundry.soundassist.audio.TestSound
import com.prooffoundry.soundassist.audio.VolumeController
import com.prooffoundry.soundassist.control.NotificationHelper
import com.prooffoundry.soundassist.data.SettingsStore
import kotlinx.coroutines.delay

private fun channelColor(channel: SoundChannel): Color = when (channel) {
    SoundChannel.MEDIA -> SkyCyan
    SoundChannel.RING -> ProofTeal
    SoundChannel.ALERTS -> SunGold
    SoundChannel.ALARM -> SunOrange
    SoundChannel.CALL -> ReceiptWhite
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
            Text(
                text = "Sound Assist",
                color = ProofTeal,
                fontSize = 34.sp,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "Volume controls anyone can understand.",
                color = ReceiptWhite.copy(alpha = 0.7f),
                fontSize = 16.sp
            )
            Spacer(Modifier.height(20.dp))
            Text(
                text = "What do you want to change?",
                color = ReceiptWhite,
                fontSize = 22.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.height(12.dp))

            states.forEach { state ->
                VolumeRow(
                    state = state,
                    onMinus = { runAction { controller.step(state.channel, up = false) } },
                    onPlus = { runAction { controller.step(state.channel, up = true) } },
                    onTest = { TestSound.play(state.channel) }
                )
                Spacer(Modifier.height(12.dp))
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
                Spacer(Modifier.height(12.dp))
            }

            Text(
                text = "Quick setups",
                color = ReceiptWhite,
                fontSize = 22.sp,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.height(12.dp))

            Preset.entries.forEach { preset ->
                Button(
                    onClick = { runAction { controller.applyPreset(preset) } },
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = IronGray,
                        contentColor = ReceiptWhite
                    ),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(60.dp)
                ) {
                    Text(
                        text = "${preset.emoji}   ${preset.label}",
                        fontSize = 19.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
                Spacer(Modifier.height(10.dp))
            }

            Spacer(Modifier.height(12.dp))
            Text(
                text = "Quick modes",
                color = ReceiptWhite,
                fontSize = 22.sp,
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
                        subtitle = "Keep a notification with Loud and Bedtime buttons.",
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
                modifier = Modifier.fillMaxWidth().height(64.dp)
            ) {
                Text("Test all sounds", fontSize = 20.sp, fontWeight = FontWeight.Bold)
            }
            Spacer(Modifier.height(10.dp))
            OutlinedButton(
                onClick = { activity?.finish() },
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth().height(64.dp)
            ) {
                Text("Done", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = ReceiptWhite)
            }
            Spacer(Modifier.height(8.dp))
            Text(
                text = "by The Proof Foundry",
                color = ReceiptWhite.copy(alpha = 0.5f),
                fontSize = 13.sp,
                modifier = Modifier.fillMaxWidth(),
                textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )
            Spacer(Modifier.height(16.dp))
        }

        if (showVolumeMenu.value) {
            VolumeMenuSheet(
                controller = controller,
                refresh = refresh + volumeTick,
                onPreset = { preset -> runAction { controller.applyPreset(preset) } },
                onDismiss = { showVolumeMenu.value = false }
            )
            LaunchedEffect(volumeTick) {
                delay(3000)
                showVolumeMenu.value = false
            }
        }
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

@Composable
private fun VolumeRow(
    state: ChannelState,
    onMinus: () -> Unit,
    onPlus: () -> Unit,
    onTest: () -> Unit
) {
    val accent = channelColor(state.channel)
    Card(
        colors = CardDefaults.cardColors(containerColor = IronGray),
        shape = RoundedCornerShape(20.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(Modifier.padding(16.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(text = state.channel.emoji, fontSize = 32.sp)
                Spacer(Modifier.width(14.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        text = state.channel.label,
                        color = ReceiptWhite,
                        fontSize = 21.sp,
                        fontWeight = FontWeight.Bold
                    )
                    state.channel.note?.let {
                        Text(
                            text = it,
                            color = ReceiptWhite.copy(alpha = 0.55f),
                            fontSize = 13.sp
                        )
                    }
                }
                Text(
                    text = "${state.percent}%",
                    color = accent,
                    fontSize = 26.sp,
                    fontWeight = FontWeight.Bold
                )
            }
            Spacer(Modifier.height(12.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Button(
                    onClick = onMinus,
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = FoundryBlack,
                        contentColor = accent
                    ),
                    modifier = Modifier.weight(1f).height(64.dp)
                ) {
                    Text("\u2212", fontSize = 34.sp, fontWeight = FontWeight.Bold)
                }
                OutlinedButton(
                    onClick = onTest,
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.height(64.dp)
                ) {
                    Text("Test", fontSize = 16.sp, color = ReceiptWhite)
                }
                Button(
                    onClick = onPlus,
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = accent,
                        contentColor = FoundryBlack
                    ),
                    modifier = Modifier.weight(1f).height(64.dp)
                ) {
                    Text("+", fontSize = 34.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}
