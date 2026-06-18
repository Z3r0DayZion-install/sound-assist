package com.prooffoundry.soundassist.audio

import android.content.Context
import android.media.AudioManager
import kotlin.math.roundToInt

data class ChannelState(val channel: SoundChannel, val percent: Int)

class VolumeController(context: Context) {

    private val audioManager =
        context.applicationContext.getSystemService(Context.AUDIO_SERVICE) as AudioManager

    fun percent(channel: SoundChannel): Int {
        val max = audioManager.getStreamMaxVolume(channel.streamType).coerceAtLeast(1)
        val current = audioManager.getStreamVolume(channel.streamType)
        return (current * 100f / max).roundToInt()
    }

    fun snapshot(): List<ChannelState> =
        SoundChannel.entries.map { ChannelState(it, percent(it)) }

    fun step(channel: SoundChannel, up: Boolean): Boolean {
        val max = audioManager.getStreamMaxVolume(channel.streamType)
        val current = audioManager.getStreamVolume(channel.streamType)
        val target = (current + if (up) 1 else -1).coerceIn(0, max)
        return setIndex(channel, target)
    }

    fun setPercent(channel: SoundChannel, percent: Int): Boolean {
        val max = audioManager.getStreamMaxVolume(channel.streamType)
        val target = (percent.coerceIn(0, 100) / 100f * max).roundToInt()
        return setIndex(channel, target)
    }

    fun applyPreset(preset: Preset): Boolean {
        var allOk = true
        preset.targets.forEach { (channel, percent) ->
            if (!setPercent(channel, percent)) allOk = false
        }
        return allOk
    }

    private fun setIndex(channel: SoundChannel, index: Int): Boolean {
        return try {
            audioManager.setStreamVolume(channel.streamType, index, 0)
            true
        } catch (e: SecurityException) {
            false
        }
    }
}
