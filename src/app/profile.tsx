// src/app/profile.tsx
import { View, Text, Pressable, ScrollView, StyleSheet, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BottomNav } from '@/components/bottom-nav';

type IconName = React.ComponentProps<typeof MaterialIcons>['name'];

interface ProfileMenuItemProps {
    icon: IconName;
    label: string;
}

function ProfileMenuItem({ icon, label }: ProfileMenuItemProps) {
    return (
        <Pressable style={styles.menuItem}>
            <View style={styles.iconBox}>
                <MaterialIcons name={icon} size={20} color="#164CD7" />
            </View>
            <Text style={styles.menuLabel}>{label}</Text>
            <MaterialIcons name="chevron-right" size={20} color="#9CA3AF" />
        </Pressable>
    );
}

export default function ProfileScreen() {
    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Шапка */}
                <View style={styles.header}>
                    <Text style={styles.title}>Профиль</Text>
                </View>

                {/* Карточка пользователя */}
                <View style={styles.userCard}>
                    <View style={styles.userInfoRow}>
                        {/* Заглушка аватара */}
                        <Image
                            source={{ uri: 'https://placehold.co/57x57/EAF0FF/164CD7?text=A' }}
                            style={styles.avatar}
                        />
                        <View style={styles.userTexts}>
                            <Text style={styles.userName}>Анна Смирнова</Text>
                            <Text style={styles.userEmail}>anna@example.ru</Text>
                        </View>
                    </View>

                    <Pressable style={styles.editButton}>
                        <Text style={styles.editButtonText}>Редактировать профиль</Text>
                    </Pressable>
                </View>

                {/* Меню настроек */}
                <View style={styles.settingsCard}>
                    <ProfileMenuItem icon="favorite-border" label="Избранные отели" />
                    <View style={styles.divider} />

                    <ProfileMenuItem icon="notifications-none" label="Уведомления" />
                    <View style={styles.divider} />

                    <ProfileMenuItem icon="calendar-today" label="Мои бронирования" />
                    <View style={styles.divider} />

                    <ProfileMenuItem icon="star-border" label="Мои отзывы" />
                </View>

                {/* Кнопка Выйти */}
                <Pressable style={styles.logoutButton}>
                    <MaterialIcons name="logout" size={18} color="#164CD7" />
                    <Text style={styles.logoutText}>Выйти</Text>
                </Pressable>
            </ScrollView>

            {/* Нижнее меню */}
            <BottomNav />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    content: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20, gap: 13 },

    // --- Шапка ---
    header: { marginBottom: 4 },
    title: { fontSize: 18, fontWeight: '700', color: '#142139' },

    // --- Карточка пользователя ---
    userCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 13,
    },
    userInfoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    avatar: { width: 57, height: 57, borderRadius: 29 },
    userTexts: { flex: 1, gap: 3 },
    userName: { fontSize: 18, fontWeight: '700', color: '#142139' },
    userEmail: { fontSize: 13, fontWeight: '400', color: '#52617A' },

    editButton: {
        backgroundColor: '#EAF0FF',
        borderRadius: 13,
        height: 38,
        alignItems: 'center',
        justifyContent: 'center',
    },
    editButtonText: { color: '#164CD7', fontSize: 12, fontWeight: '600' },

    // --- Меню настроек ---
    settingsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        paddingHorizontal: 12,
        paddingVertical: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        gap: 10,
    },
    iconBox: {
        width: 34, height: 34,
        backgroundColor: '#EAF0FF',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuLabel: { flex: 1, fontSize: 13, fontWeight: '600', color: '#142139' },
    divider: { height: 1, backgroundColor: '#DFE5F0' },

    // --- Кнопка выхода ---
    logoutButton: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        height: 46,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 4,
    },
    logoutText: { color: '#164CD7', fontSize: 14, fontWeight: '600' },
});