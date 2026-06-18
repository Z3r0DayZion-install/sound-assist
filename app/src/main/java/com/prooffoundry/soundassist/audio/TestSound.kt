package com.prooffoundry.soundassist.audio

import android.media.ToneGenerator
import android.os.Handler
import android.os.Looper

object TestSound {

    fun play(channel: SoundChannel, durationMs: Int = 700) {
        val toneGenerator = try {
            ToneGenerator(channel.streamType, ToneGenerator.MAX_VOLUME)
        } catch (e: RuntimeException) {
            return
        }
        toneGenerator.startTone(ToneGenerator.TONE_PROP_BEEP2, durationMs)
        Handler(Looper.getMainLooper()).postDelayed(
            { toneGenerator.release() },
            (durationMs + 200).toLong()
        )
    }
}
