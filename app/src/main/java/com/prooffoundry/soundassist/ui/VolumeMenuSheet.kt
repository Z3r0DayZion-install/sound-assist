package com.prooffoundry.soundassist.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.prooffoundry.soundassist.audio.SoundChannel
import com.prooffoundry.soundassist.audio.VolumeController

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun VolumeMenuSheet(
    controller: VolumeController,
    refresh: Int,
    onQuietNow: () -> Unit,
    onHearCalls: () -> Unit,
    onBedtime: () -> Unit,
    onDismiss: () -> Unit
) {
    val sheetState = rememberModalBottomSheetState()
    val mediaPercent = remember(refresh) { controller.percent(SoundChannel.MEDIA) }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = IronGray
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 8.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = "Sound Assist",
                    color = ProofTeal,
                    fontSize = 22.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.weight(1f)
                )
                Text(
                    text = "$mediaPercent%",
                    color = SkyCyan,
                    fontSize = 22.sp,
                    fontWeight = FontWeight.Bold
                )
            }
            Spacer(Modifier.height(8.dp))
            Text(
                text = "Videos & Music",
                color = ReceiptWhite.copy(alpha = 0.7f),
                fontSize = 14.sp
            )
            Text(
                text = "YouTube, websites, games, music",
                color = ReceiptWhite.copy(alpha = 0.45f),
                fontSize = 12.sp
            )
            Spacer(Modifier.height(6.dp))
            LinearProgressIndicator(
                progress = { mediaPercent / 100f },
                color = ProofTeal,
                trackColor = FoundryBlack,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(12.dp)
                    .clip(RoundedCornerShape(6.dp))
            )
            Spacer(Modifier.height(8.dp))
            Text(
                text = "Volume button menu while Sound Assist is open",
                color = ReceiptWhite.copy(alpha = 0.4f),
                fontSize = 11.sp
            )
            Spacer(Modifier.height(16.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                MenuPresetButton("Quiet Now", WarningRed) { onQuietNow() }
                MenuPresetButton("Hear Calls", ProofTeal) { onHearCalls() }
                MenuPresetButton("Bedtime", SunOrange) { onBedtime() }
            }
            Spacer(Modifier.height(12.dp))
        }
    }
}

@Composable
private fun androidx.compose.foundation.layout.RowScope.MenuPresetButton(
    label: String,
    accent: androidx.compose.ui.graphics.Color,
    onClick: () -> Unit
) {
    Button(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        contentPadding = PaddingValues(horizontal = 4.dp, vertical = 8.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = accent,
            contentColor = if (accent == IronGray) ReceiptWhite else FoundryBlack
        ),
        modifier = Modifier
            .weight(1f)
            .height(60.dp)
    ) {
        Text(
            text = label,
            fontSize = 16.sp,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            softWrap = false
        )
    }
}
