// src/components/themed-view.tsx
import { View, ViewProps, useColorScheme } from 'react-native';

export function ThemedView(props: ViewProps) {
  const colorScheme = useColorScheme(); // 'light' | 'dark' | null
  const isDark = colorScheme === 'dark';

  // Простой пример: меняем фон в зависимости от темы
  return (
      <View
          {...props}
          style={[
            { backgroundColor: isDark ? '#1f1f1f' : '#ffffff' },
            props.style,
          ]}
      />
  );
}