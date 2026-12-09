// src/components/themed-text.tsx
import { Text, TextProps, useColorScheme } from 'react-native';

type ThemedTextProps = TextProps & {
  type?: 'title' | 'small';
  themeColor?: 'text' | 'textSecondary';
};

export function ThemedText({ type, themeColor, style, ...rest }: ThemedTextProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Базовые стили в зависимости от типа и темы
  const baseStyles: any = {
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: isDark ? '#ffffff' : '#111827',
    },
    small: {
      fontSize: 14,
      color: themeColor === 'textSecondary'
          ? (isDark ? '#9ca3af' : '#6b7280')
          : (isDark ? '#ffffff' : '#111827'),
    },
  }[type || 'small'];

  return <Text style={[baseStyles, style]} {...rest} />;
}