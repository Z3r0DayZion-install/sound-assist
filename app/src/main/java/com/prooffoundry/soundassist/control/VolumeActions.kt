package com.prooffoundry.soundassist.control

import android.content.Context
import com.prooffoundry.soundassist.audio.Preset
import com.prooffoundry.soundassist.audio.SoundChannel
import com.prooffoundry.soundassist.audio.VolumeController

object VolumeActions {

    const val MUSIC_UP = "MUSIC_UP"
    const val MUSIC_DOWN = "MUSIC_DOWN"
    const val RING_UP = "RING_UP"
    const val RING_DOWN = "RING_DOWN"
    const val LOUD = "LOUD"
    const val BEDTIME = "BEDTIME"

    fun apply(context: Context, action: String) {
        val controller = VolumeController(context)
        when (action) {
            MUSIC_UP -> controller.step(SoundChannel.MEDIA, up = true)
            MUSIC_DOWN -> controller.step(SoundChannel.MEDIA, up = false)
            RING_UP -> controller.step(SoundChannel.RING, up = true)
            RING_DOWN -> controller.step(SoundChannel.RING, up = false)
            LOUD -> controller.applyPreset(Preset.LOUD)
            BEDTIME -> controller.applyPreset(Preset.BEDTIME)
        }
    }
}
