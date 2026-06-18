package com.prooffoundry.soundassist.widget

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.action.Action
import androidx.glance.action.ActionParameters
import androidx.glance.action.actionParametersOf
import androidx.glance.action.actionStartActivity
import androidx.glance.action.clickable
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.GlanceAppWidgetReceiver
import androidx.glance.appwidget.action.ActionCallback
import androidx.glance.appwidget.action.actionRunCallback
import androidx.glance.appwidget.cornerRadius
import androidx.glance.appwidget.provideContent
import androidx.glance.background
import androidx.glance.layout.Alignment
import androidx.glance.layout.Box
import androidx.glance.layout.Column
import androidx.glance.layout.Row
import androidx.glance.layout.Spacer
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.fillMaxWidth
import androidx.glance.layout.height
import androidx.glance.layout.padding
import androidx.glance.layout.width
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.glance.unit.ColorProvider
import com.prooffoundry.soundassist.MainActivity
import com.prooffoundry.soundassist.audio.SoundChannel
import com.prooffoundry.soundassist.audio.VolumeController
import com.prooffoundry.soundassist.control.VolumeActions

private val FoundryBlack = Color(0xFF0B0F14)
private val IronGray = Color(0xFF1C232B)
private val ProofTeal = Color(0xFF00D1B2)
private val ReceiptWhite = Color(0xFFF4F7F8)
private val SkyCyan = Color(0xFF45C8FF)
private val SunOrange = Color(0xFFFF9F43)

private val ActionKey = ActionParameters.Key<String>("action")

class SoundAssistWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            val controller = VolumeController(context)
            WidgetContent(
                musicPercent = controller.percent(SoundChannel.MEDIA),
                ringPercent = controller.percent(SoundChannel.RING)
            )
        }
    }
}

@Composable
private fun WidgetContent(musicPercent: Int, ringPercent: Int) {
    Column(
        modifier = GlanceModifier
            .fillMaxSize()
            .background(FoundryBlack)
            .padding(10.dp)
    ) {
        Text(
            text = "\uD83D\uDD0A  Sound Assist",
            style = TextStyle(
                color = ColorProvider(ProofTeal),
                fontSize = 15.sp,
                fontWeight = FontWeight.Bold
            )
        )
        Spacer(GlanceModifier.height(6.dp))

        ControlRow(
            label = "Music  $musicPercent%",
            accent = SkyCyan,
            downAction = VolumeActions.MUSIC_DOWN,
            upAction = VolumeActions.MUSIC_UP
        )
        Spacer(GlanceModifier.height(6.dp))
        ControlRow(
            label = "Ring  $ringPercent%",
            accent = ProofTeal,
            downAction = VolumeActions.RING_DOWN,
            upAction = VolumeActions.RING_UP
        )
        Spacer(GlanceModifier.height(6.dp))

        Row(modifier = GlanceModifier.fillMaxWidth()) {
            PillButton("Quiet Now", SkyCyan, FoundryBlack, callbackAction(VolumeActions.QUIET_NOW), GlanceModifier.defaultWeight())
            Spacer(GlanceModifier.width(6.dp))
            PillButton("Hear Calls", ProofTeal, FoundryBlack, callbackAction(VolumeActions.HEAR_CALLS), GlanceModifier.defaultWeight())
            Spacer(GlanceModifier.width(6.dp))
            PillButton("Bedtime", SunOrange, FoundryBlack, callbackAction(VolumeActions.BEDTIME), GlanceModifier.defaultWeight())
        }
        Spacer(GlanceModifier.height(6.dp))
        PillButton("Open Sound Assist", IronGray, ReceiptWhite, actionStartActivity<MainActivity>(), GlanceModifier.fillMaxWidth())
    }
}

@Composable
private fun ControlRow(label: String, accent: Color, downAction: String, upAction: String) {
    Row(
        modifier = GlanceModifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(modifier = GlanceModifier.defaultWeight()) {
            Text(
                text = label,
                style = TextStyle(
                    color = ColorProvider(accent),
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Bold
                )
            )
        }
        PillButton("\u2212", FoundryBlack, accent, callbackAction(downAction), GlanceModifier.width(64.dp))
        Spacer(GlanceModifier.width(6.dp))
        PillButton("+", accent, FoundryBlack, callbackAction(upAction), GlanceModifier.width(64.dp))
    }
}

@Composable
private fun PillButton(
    label: String,
    background: Color,
    foreground: Color,
    action: Action,
    modifier: GlanceModifier
) {
    Box(
        modifier = modifier
            .height(48.dp)
            .background(background)
            .cornerRadius(12.dp)
            .clickable(action),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = TextStyle(
                color = ColorProvider(foreground),
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold
            )
        )
    }
}

private fun callbackAction(action: String): Action =
    actionRunCallback<WidgetVolumeAction>(actionParametersOf(ActionKey to action))

class WidgetVolumeAction : ActionCallback {
    override suspend fun onAction(
        context: Context,
        glanceId: GlanceId,
        parameters: ActionParameters
    ) {
        val action = parameters[ActionKey] ?: return
        VolumeActions.apply(context, action)
        SoundAssistWidget().update(context, glanceId)
    }
}

class SoundAssistWidgetReceiver : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = SoundAssistWidget()
}
