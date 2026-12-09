// src/app/bookings.tsx
import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BottomNav } from '@/components/bottom-nav';

// Типы для данных
type BookingStatus = 'confirmed' | 'pending' | 'cancelled';
type Booking = {
    id: number;
    hotel: string;
    roomType: string;
    guests: number;
    dates: string;
    price: number;
    status: BookingStatus;
    image: any;
};

const MOCK_BOOKINGS: Booking[] = [
    {
        id: 1,
        hotel: 'Отель «Тихая Нева»',
        roomType: 'Стандарт',
        guests: 2,
        dates: '12–15 декабря',
        price: 21600,
        status: 'confirmed',
        image: require('../../assets/images/hostel1.png'),
    },
    {
        id: 2,
        hotel: 'Отель «Северный свет»',
        roomType: 'Люкс',
        guests: 1,
        dates: '20–22 декабря',
        price: 9800,
        status: 'pending',
        image: require('../../assets/images/hostel2.png'),
    },
    {
        id: 3,
        hotel: 'Отель «Морской бриз»',
        roomType: 'Стандарт',
        guests: 2,
        dates: '5–7 января',
        price: 14200,
        status: 'cancelled',
        image: require('../../assets/images/hostel1.png'),
    },
];

function formatPrice(n: number) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

function StatusBadge({ status }: { status: BookingStatus }) {
    const config = {
        confirmed: { text: 'Подтверждено', bg: '#E6F9ED', color: '#16A34A' },
        pending: { text: 'Ожидает оплаты', bg: '#FEF3C7', color: '#D97706' },
        cancelled: { text: 'Отменено', bg: '#F3F4F6', color: '#6B7280' },
    };
    const c = config[status];
    return (
        <View style={[styles.badge, { backgroundColor: c.bg }]}>
            <Text style={[styles.badgeText, { color: c.color }]}>{c.text}</Text>
        </View>
    );
}

export default function BookingsScreen() {
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

    // Фильтрация (пока заглушка, т.к. в моке все даты будущие)
    const filtered = MOCK_BOOKINGS.filter(b =>
        activeTab === 'upcoming' ? b.status !== 'cancelled' : b.status === 'cancelled'
    );

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Заголовок */}
                <View style={styles.header}>
                    <Text style={styles.title}>Мои бронирования</Text>
                    <Text style={styles.subtitle}>3 поездки · 2 предстоящие</Text>
                </View>

                {/* Табы переключения */}
                <View style={styles.tabsContainer}>
                    <Pressable
                        style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
                        onPress={() => setActiveTab('upcoming')}
                    >
                        <Text style={[styles.tabText, activeTab === 'upcoming' && styles.tabTextActive]}>
                            Предстоящие
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[styles.tab, activeTab === 'past' && styles.tabActive]}
                        onPress={() => setActiveTab('past')}
                    >
                        <Text style={[styles.tabText, activeTab === 'past' && styles.tabTextActive]}>
                            Прошлые
                        </Text>
                    </Pressable>
                </View>

                {/* Список карточек */}
                <View style={styles.list}>
                    {filtered.map(booking => (
                        <View key={booking.id} style={styles.card}>
                            <Image source={booking.image} style={styles.cardImage} resizeMode="cover" />

                            <View style={styles.cardContent}>
                                <View style={styles.cardHeader}>
                                    <Text style={styles.hotelName}>{booking.hotel}</Text>
                                    <StatusBadge status={booking.status} />
                                </View>

                                <Text style={styles.roomInfo}>
                                    {booking.roomType} · {booking.guests} гостя
                                </Text>

                                <View style={styles.cardFooter}>
                                    <View style={styles.dateRow}>
                                        <MaterialIcons name="calendar-today" size={14} color="#6B7280" />
                                        <Text style={styles.dateText}>{booking.dates}</Text>
                                    </View>
                                    <Text style={styles.price}>{formatPrice(booking.price)}</Text>
                                </View>
                            </View>
                        </View>
                    ))}

                    {filtered.length === 0 && (
                        <Text style={styles.emptyText}>Нет бронирований в этой категории</Text>
                    )}
                </View>

                <Pressable style={styles.showMore}>
                    <Text style={styles.showMoreText}>Показать ещё</Text>
                </Pressable>
            </ScrollView>

            <BottomNav />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F9FAFB' },
    content: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 },

    header: { marginBottom: 20 },
    title: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 4 },
    subtitle: { fontSize: 14, color: '#6B7280' },

    tabsContainer: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: 16,
        padding: 4,
        marginBottom: 24,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 12,
    },
    tabActive: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOffset: {width:0, height:1}, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
    tabText: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
    tabTextActive: { color: '#111827' },

    list: { gap: 16 },
    card: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    cardImage: { width: 90, height: 90, borderRadius: 14 },
    cardContent: { flex: 1, marginLeft: 14, justifyContent: 'space-between' },

    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    hotelName: { flex: 1, fontSize: 15, fontWeight: '700', color: '#111827', marginRight: 8 },

    badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    badgeText: { fontSize: 10, fontWeight: '700' },

    roomInfo: { fontSize: 12, color: '#6B7280', marginTop: 4 },

    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
    dateRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    dateText: { fontSize: 12, color: '#6B7280' },
    price: { fontSize: 16, fontWeight: '800', color: '#111827' },

    showMore: { marginTop: 24, alignItems: 'center', paddingVertical: 10 },
    showMoreText: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
    emptyText: { textAlign: 'center', color: '#9CA3AF', marginTop: 40 },
});