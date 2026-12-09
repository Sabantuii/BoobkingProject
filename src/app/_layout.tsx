// src/app/_layout.tsx
// Корневой layout — обёртка для всех экранов (аналог NavHost в Compose).

import { Stack, ThemeProvider } from 'expo-router';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  // app.json теперь принудительно задаёт "light",
  // поэтому useColorScheme() всегда вернёт 'light'.
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider value={theme}>
      {/* Тёмные иконки статус-бара — как на макете */}
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}/>
    </ThemeProvider>
  );
}
