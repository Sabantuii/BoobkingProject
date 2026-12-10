import { useCallback, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, Pressable, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { BottomNav } from '@/components/bottom-nav';
import { cancelBooking, fetchBookings, fetchHotel } from '@/services/api';
import type { Booking, BookingStatus } from '@/types/api';
import { resolveFileUrl } from '@/constants/api';
import { errorText, formatPrice, formatStay, guestsLabel } from '@/lib/format';

const STATUS_LABEL: Record<BookingStatus, { text: string; bg: string; color: string }> = {
    confirmed: { text: 'Подтверждено', bg: '#E6F9ED', color: '#16A34A' },
    pending: { text: 'Ожидает', bg: '#FEF3C7', color: '#D97706' },
    cancelled: { text: 'Отменено', bg: '#F3F4F6', color: '#6B7280' },
    completed: { text: 'Завершено', bg: '#EAF0FF', color: '#164CD7' },
};

function isUpcoming(status: BookingStatus) {
    return status === 'confirmed' || status === 'pending';
}

export default function BookingsScreen() {
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [photos, setPhotos] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancellingId, setCancellingId] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const list = await fetchBookings();
            setBookings(list);
            const ids = [...new Set(list.map(item => item.hotel))];
            const nextPhotos: Record<string, string> = {};
            await Promise.all(ids.map(async (hotelId) => {
                try {
                    const hotel = await fetchHotel(hotelId);
                    const url = hotel.photos[0]?.url;
                    if (url) nextPhotos[hotelId] = resolveFileUrl(url);
                } catch {
                    // Фото необязательно для списка.
                }
            }));
            setPhotos(nextPhotos);
        } catch (err) {
            setError(errorText(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        void load();
    }, [load]));

    const filtered = bookings.filter(item =>
        activeTab === 'upcoming' ? isUpcoming(item.status) : !isUpcoming(item.status),
    );
    const upcomingCount = bookings.filter(item => isUpcoming(item.status)).length;

    const cancel = async (id: string) => {
        setCancellingId(id);
        try {
            const updated = await cancelBooking(id);
            setBookings(current => current.map(item => item.id === id ? updated : item));
        } catch (err) {
            setError(errorText(err));
        } finally {
            setCancellingId(null);
        }
    };

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>Мои бронирования</Text>
                    <Text style={styles.subtitle}>
                        {bookings.length} всего · {upcomingCount} предстоящие
                    </Text>
                </View>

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

                {loading ? <ActivityIndicator color="#164CD7" /> : null}
                {error ? <Text style={styles.error}>{error}</Text> : null}

                <View style={styles.list}>
                    {filtered.map(booking => {
                        const status = STATUS_LABEL[booking.status] ?? STATUS_LABEL.pending;
                        return (
                            <View key={booking.id} style={styles.card}>
                                <Image
                                    source={photos[booking.hotel]
                                        ? { uri: photos[booking.hotel] }
                                        : require('../../assets/images/hostel1.png')}
                                    style={styles.cardImage}
                                    resizeMode="cover"
                                />
                                <View style={styles.cardContent}>
                                    <View style={styles.cardHeader}>
                                        <Text style={styles.hotelName}>{booking.hotelName}</Text>
                                        <View style={[styles.badge, { backgroundColor: status.bg }]}>
                                            <Text style={[styles.badgeText, { color: status.color }]}>{status.text}</Text>
                                        </View>
                                    </View>
                                    <Text style={styles.roomInfo}>{guestsLabel(booking.guestsNumber)}</Text>
                                    <View style={styles.cardFooter}>
                                        <View style={styles.dateRow}>
                                            <MaterialIcons name="calendar-today" size={14} color="#6B7280" />
                                            <Text style={styles.dateText}>
                                                {formatStay(booking.date_in, booking.date_out)}
                                            </Text>
                                        </View>
                                        <Text style={styles.price}>{formatPrice(booking.total)}</Text>
                                    </View>
                                    {isUpcoming(booking.status) ? (
                                        <Pressable
                                            onPress={() => cancel(booking.id)}
                                            disabled={cancellingId === booking.id}
                                        >
                                            <Text style={styles.cancelText}>
                                                {cancellingId === booking.id ? 'Отменяем...' : 'Отменить'}
                                            </Text>
                                        </Pressable>
                                    ) : null}
                                </View>
                            </View>
                        );
                    })}
                    {!loading && filtered.length === 0 ? (
                        <Text style={styles.emptyText}>Нет бронирований в этой категории</Text>
                    ) : null}
                </View>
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
        flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: 16, padding: 4, marginBottom: 24,
    },
    tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
    tabActive: { backgroundColor: '#FFFFFF' },
    tabText: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
    tabTextActive: { color: '#111827' },
    list: { gap: 16 },
    card: {
        flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 12,
    },
    cardImage: { width: 90, height: 90, borderRadius: 14 },
    cardContent: { flex: 1, marginLeft: 14, gap: 4 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    hotelName: { flex: 1, fontSize: 15, fontWeight: '700', color: '#111827', marginRight: 8 },
    badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    badgeText: { fontSize: 10, fontWeight: '700' },
    roomInfo: { fontSize: 12, color: '#6B7280' },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
    dateRow: { flexDirection: 'row', alignItems: 'center', gap: 4, flex: 1 },
    dateText: { fontSize: 12, color: '#6B7280' },
    price: { fontSize: 16, fontWeight: '800', color: '#111827' },
    cancelText: { fontSize: 13, fontWeight: '600', color: '#DC2626', marginTop: 4 },
    emptyText: { textAlign: 'center', color: '#9CA3AF', marginTop: 40 },
    error: { color: '#DC2626', marginBottom: 12 },
});
