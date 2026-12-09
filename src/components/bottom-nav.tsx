// src/components/bottom-nav.tsx
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';

const TABS = [
    { label: 'Поиск', icon: 'search', href: '/search_hostel' },
    { label: 'Брони', icon: 'event', href: '/booking' },
    { label: 'Профиль', icon: 'person-outline', href: '/profile' }, // person-outline выглядит чище
] as const;

export function BottomNav() {
    const pathname = usePathname();

    return (
        <View style={styles.bar}>
            {TABS.map(tab => {
                // Проверяем, начинается ли текущий путь с href вкладки
                // Это нужно, чтобы если мы внутри /bookings/details, вкладка всё равно горела
                const active = pathname === tab.href || pathname.startsWith(tab.href + '/');

                return (
                    <Pressable
                        key={tab.href}
                        style={styles.item}
                        onPress={() => {
                            if (pathname !== tab.href) {
                                router.push(tab.href);
                            }
                        }}
                    >
                        <View style={[styles.iconBox, active && styles.iconBoxActive]}>
                            <MaterialIcons
                                name={tab.icon}
                                size={24}
                                color={active ? '#164CD7' : '#9CA3AF'}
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
        paddingBottom: 20, // Отступ под Home Indicator
        paddingTop: 12,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    item: {
        alignItems: 'center',
        gap: 6,
        flex: 1
    },
    iconBox: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 16,
    },
    iconBoxActive: {
        backgroundColor: '#EFF6FF'
    },
    label: {
        fontSize: 12,
        fontWeight: '500',
        color: '#9CA3AF'
    },
    labelActive: {
        color: '#164CD7',
        fontWeight: '600'
    },
});