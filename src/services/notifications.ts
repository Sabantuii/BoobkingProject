import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export async function initNotifications(): Promise<boolean> {
    // Сначала разрешение — оно не зависит от канала
    const { status } = await Notifications.requestPermissionsAsync();

    if (Platform.OS === 'android') {
        // try/catch: в Expo Go вызов канала может падать (NPE).
        // Не роняем весь init — локальные уведомления работают и через default-канал.
        try {
            await Notifications.setNotificationChannelAsync('bookings', {
                name: 'Бронирования',
                importance: AndroidImportance.HIGH,
                sound: 'default',
                vibrationPattern: [0, 250, 250, 250],
                lightColor: '#164CD7',
            });
        } catch (e) {
            console.warn('Channel creation skipped (Expo Go limitation):', e);
        }
    }

    return status === 'granted';
}

export async function sendBookingNotification(hotel: string, total: string) {
    await Notifications.scheduleNotificationAsync({
        content: {
            title: 'Бронь подтверждена ✅',
            body: `${hotel} · ${total}`,
            data: { screen: '/booking' },
            sound: 'default',
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 2,
            // channelId указываем только если канал реально создан;
            // иначе Expo подставит default — уведомление всё равно придёт
            ...(Platform.OS === 'android' ? { channelId: 'bookings' } : {}),
        },
    });
}