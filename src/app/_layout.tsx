// src/app/_layout.tsx
import { useEffect, type ReactNode } from 'react';
import { Stack, useRouter } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { initNotifications } from '@/services/notifications';

import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

export default function RootLayout() {
    const router = useRouter();

    // Хук сам отдаёт последний response (холодный старт) и обновляется при новых тапах.
    // Заменяет и addNotificationResponseReceivedListener, и getLastNotificationResponseAsync.
    const lastResponse = Notifications.useLastNotificationResponse();

    // 1. Канал + разрешение при старте
    useEffect(() => {
        void initNotifications().catch((e) =>
            console.warn('Notifications init failed:', e)
        );
    }, []);

    // 2. Тап по уведомлению (и холодный, и горячий старт)
    useEffect(() => {
        if (!lastResponse) return;

        const screen = lastResponse.notification.request.content.data?.screen;
        if (typeof screen === 'string') {
            router.push(screen as any);
        }
    }, [lastResponse, router]);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <BottomSheetModalProvider>
                <Stack screenOptions={{ headerShown: false }} />
            </BottomSheetModalProvider>
        </GestureHandlerRootView>
    );
}