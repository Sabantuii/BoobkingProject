// src/app/_layout.tsx
// Корневой layout — обёртка для всех экранов (аналог NavHost в Compose).

import 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {BottomSheetModalProvider} from "@gorhom/bottom-sheet";

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <BottomSheetModalProvider>
                <Stack screenOptions={{ headerShown: false }} />
            </BottomSheetModalProvider>
        </GestureHandlerRootView>
    );
}