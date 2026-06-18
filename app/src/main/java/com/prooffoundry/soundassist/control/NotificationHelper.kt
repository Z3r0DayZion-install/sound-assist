package com.prooffoundry.soundassist.control

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import com.prooffoundry.soundassist.MainActivity
import com.prooffoundry.soundassist.R

object NotificationHelper {

    private const val CHANNEL_ID = "sound_assist_controls"
    private const val NOTIFICATION_ID = 1001

    fun ensureChannel(context: Context) {
        val manager = context.getSystemService(NotificationManager::class.java)
        if (manager.getNotificationChannel(CHANNEL_ID) == null) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Sound Assist controls",
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Quick volume controls"
                setShowBadge(false)
            }
            manager.createNotificationChannel(channel)
        }
    }

    fun show(context: Context) {
        ensureChannel(context)

        val openIntent = PendingIntent.getActivity(
            context, 0,
            Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
            PendingIntent.FLAG_IMMUTABLE
        )

        fun broadcast(action: String, requestCode: Int): PendingIntent =
            PendingIntent.getBroadcast(
                context, requestCode,
                Intent(context, VolumeActionReceiver::class.java)
                    .setPackage(context.packageName)
                    .putExtra(VolumeActionReceiver.EXTRA_ACTION, action),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
            )

        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_sound)
            .setContentTitle("Sound Assist")
            .setContentText("Fix confusing phone volume fast.")
            .setOngoing(true)
            .setShowWhen(false)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setContentIntent(openIntent)
            .addAction(0, "Quiet Now", broadcast(VolumeActions.QUIET_NOW, 1))
            .addAction(0, "Hear Calls", broadcast(VolumeActions.HEAR_CALLS, 2))
            .addAction(0, "Open", openIntent)
            .build()

        try {
            NotificationManagerCompat.from(context).notify(NOTIFICATION_ID, notification)
        } catch (e: SecurityException) {
            // POST_NOTIFICATIONS not granted yet; caller handles the request.
        }
    }

    fun cancel(context: Context) {
        NotificationManagerCompat.from(context).cancel(NOTIFICATION_ID)
    }
}
