import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';

const TABS = [
    { label: 'Поиск', icon: 'search', href: '/search' },
    { label: 'Брони', icon: 'event', href: '/bookings' },
    { label: 'Профиль', icon: 'person', href: '/profile' },
] as const;

export function BottomNav() {
    const pathname = usePathname();

    return (
        <View style={styles.bar}>
            {TABS.map(tab => {
                const active = pathname === tab.href;
                return (
                    <Pressable
                        key={tab.href}
                        style={styles.item}
                        onPress={() => router.push(tab.href)}
                    >
                        <View style={[styles.iconBox, active && styles.iconBoxActive]}>
                            <MaterialIcons
                                name={tab.icon}
                                size={22}
                                color={active ? '#208AEF' : '#6B7280'}
                            />
                        </View>
                        <Text style={[styles.label, active && styles.labelActive]}>
                            {tab.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    bar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
        backgroundColor: '#ffffff',
    },
    item: { alignItems: 'center', gap: 4, minWidth: 70 },
    iconBox: {
        paddingHorizontal: 14,
        paddingVertical: 4,
        borderRadius: 14,
    },
    iconBoxActive: { backgroundColor: '#eff6ff' },
    label: { fontSize: 12, color: '#6B7280' },
    labelActive: { color: '#208AEF', fontWeight: '600' },
});