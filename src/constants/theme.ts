/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import { Platform } from 'react-native';


export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 4,
  one: 8,
  two: 16,
  three: 24,
  four: 32,
  five: 40,
  six: 48,
} as const;

export const Colors = {
  primary: '#208AEF',      // синий (кнопка, активный чекбокс)
  primaryDark: '#1a76d2',
  background: '#f5f5f7',   // светлый фон экрана
  surface: '#ffffff',      // белый фон карточек/полей
  textPrimary: '#111827',  // основной текст
  textSecondary: '#6b7280', // вспомогательный текст
  border: '#e5e7eb',       // границы полей ввода
  error: '#ef4444',        // красный для ошибок
} as const;

export const BottomTabInset = 0; // отступ снизу под табы (пока 0)
export const MaxContentWidth = 500; // максимальная ширина контента