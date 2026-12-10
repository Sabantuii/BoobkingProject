import { useEffect, useMemo, useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet, Image, Modal,
    PanResponder, Dimensions, ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { fetchHotel, fetchHotels, fetchRooms } from '@/services/api';
import type { HotelListItem } from '@/types/api';
import { resolveFileUrl } from '@/constants/api';
import { errorText, formatPrice, formatRating, guestsLabel, routeParam } from '@/lib/format';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PRICE_MIN = 0;
const PRICE_MAX = 50000;

type HotelCard = HotelListItem & {
    priceFrom: number | null;
    photo: string | null;
};

function RangeSlider(props: {
    min: number;
    max: number;
    lowValue: number;
    highValue: number;
    onLowChange: (value: number) => void;
    onHighChange: (value: number) => void;
}) {
    const { min, max, lowValue, highValue, onLowChange, onHighChange } = props;
    const sliderWidth = SCREEN_WIDTH - 80;
    const valueToPosition = (value: number) => ((value - min) / (max - min)) * (sliderWidth - 19);
    const positionToValue = (position: number) => {
        const clamped = Math.max(0, Math.min(sliderWidth - 19, position));
        return Math.round(min + (clamped / (sliderWidth - 19)) * (max - min));
    };

    const lowPanResponder = useMemo(
        () => PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: (evt) => {
                const newValue = positionToValue(evt.nativeEvent.locationX);
                if (newValue < highValue - 500) onLowChange(newValue);
            },
        }),
        // positionToValue зависит только от min/max, они уже в списке.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [highValue, max, min, onLowChange],
    );

    const highPanResponder = useMemo(
        () => PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: (evt) => {
                const newValue = positionToValue(evt.nativeEvent.locationX);
                if (newValue > lowValue + 500) onHighChange(newValue);
            },
        }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [lowValue, max, min, onHighChange],
    );

    const lowPosition = valueToPosition(lowValue);
    const highPosition = valueToPosition(highValue);

    return (
        <View style={styles.sliderContainer}>
            <View style={styles.sliderTrack} />
            <View style={[styles.sliderTrackActive, { left: lowPosition, width: highPosition - lowPosition }]} />
            <View style={[styles.sliderThumb, { left: lowPosition }]} {...lowPanResponder.panHandlers} />
            <View style={[styles.sliderThumb, { left: highPosition }]} {...highPanResponder.panHandlers} />
        </View>
    );
}

export default function ResultSearchScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{
        city?: string;
        cityName?: string;
        dateIn?: string;
        dateOut?: string;
        guests?: string;
    }>();
    const city = routeParam(params.city);
    const cityName = routeParam(params.cityName);
    const dateIn = routeParam(params.dateIn);
    const dateOut = routeParam(params.dateOut);
    const guests = Number(routeParam(params.guests)) || 1;

    const [hotels, setHotels] = useState<HotelCard[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filterOpen, setFilterOpen] = useState(false);
    const [priceMin, setPriceMin] = useState(PRICE_MIN);
    const [priceMax, setPriceMax] = useState(PRICE_MAX);
    const [minRating, setMinRating] = useState(0);
    const [applied, setApplied] = useState({ minPrice: PRICE_MIN, maxPrice: PRICE_MAX, minRating: 0 });

    useEffect(() => {
        let cancelled = false;
        fetchHotels({
            city: city || undefined,
            guests,
            minPrice: applied.minPrice,
            maxPrice: applied.maxPrice,
            minRating: applied.minRating > 0 ? applied.minRating : undefined,
        })
            .then(async (list) => {
                const cards = await Promise.all(list.map(async (hotel) => {
                    const [detail, rooms] = await Promise.all([
                        fetchHotel(hotel.id).catch(() => null),
                        fetchRooms(hotel.id).catch(() => []),
                    ]);
                    const prices = rooms.map(room => room.price);
                    return {
                        ...hotel,
                        priceFrom: prices.length ? Math.min(...prices) : null,
                        photo: detail?.photos[0]?.url ? resolveFileUrl(detail.photos[0].url) : null,
                    };
                }));
                if (!cancelled) {
                    setHotels(cards);
                    setError('');
                }
            })
            .catch(err => {
                if (!cancelled) setError(errorText(err));
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, [applied, city, guests]);

    const applyFilters = () => {
        setFilterOpen(false);
        setLoading(true);
        setError('');
        setApplied({ minPrice: priceMin, maxPrice: priceMax, minRating });
    };

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Pressable style={styles.logoBox} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Результаты поиска</Text>
                </View>

                <View style={styles.searchSummaryCard}>
                    <View style={styles.searchSummaryRow}>
                        <View style={styles.searchSummaryText}>
                            <Text style={styles.searchSummaryCity}>{cityName || 'Все города'}</Text>
                            <Text style={styles.searchSummaryDates}>
                                {dateIn} — {dateOut} · {guestsLabel(guests)}
                            </Text>
                        </View>
                        <Pressable style={styles.filterButton} onPress={() => setFilterOpen(true)}>
                            <MaterialIcons name="tune" size={18} color="#164CD7" />
                            <Text style={styles.filterButtonText}>Фильтр</Text>
                        </Pressable>
                    </View>
                </View>

                <Text style={styles.sortCount}>
                    {loading ? 'Ищем отели...' : `Найдено ${hotels.length}`}
                </Text>

                {loading ? <ActivityIndicator color="#164CD7" style={{ marginTop: 24 }} /> : null}
                {error ? <Text style={styles.error}>{error}</Text> : null}

                {hotels.map(hotel => (
                    <View key={hotel.id} style={styles.hotelCard}>
                        <Image
                            source={hotel.photo ? { uri: hotel.photo } : require('../../assets/images/hostel1.png')}
                            style={styles.hotelImage}
                            resizeMode="cover"
                        />
                        <View style={styles.hotelInfo}>
                            <View style={styles.hotelHeader}>
                                <Text style={styles.hotelName} numberOfLines={1}>{hotel.name}</Text>
                                <View style={styles.ratingBadge}>
                                    <Text style={styles.ratingText}>{formatRating(hotel.rating)}</Text>
                                </View>
                            </View>
                            <Text style={styles.hotelMeta}>
                                {hotel.city?.city} · {hotel.type?.type}
                            </Text>
                            <View style={styles.hotelFooter}>
                                <View style={styles.priceRow}>
                                    <Text style={styles.priceValue}>
                                        {hotel.priceFrom == null ? '—' : `от ${formatPrice(hotel.priceFrom)}`}
                                    </Text>
                                    {hotel.priceFrom != null ? <Text style={styles.pricePerNight}>/ ночь</Text> : null}
                                </View>
                                <Pressable
                                    style={styles.selectButton}
                                    onPress={() => router.push({
                                        pathname: '/hotel',
                                        params: { id: hotel.id, dateIn, dateOut, guests: String(guests) },
                                    })}
                                >
                                    <Text style={styles.selectButtonText}>Выбрать</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <Modal visible={filterOpen} animationType="slide" onRequestClose={() => setFilterOpen(false)}>
                <View style={styles.modalPage}>
                        <ScrollView style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Фильтры</Text>
                                <Pressable style={styles.closeButton} onPress={() => setFilterOpen(false)}>
                                    <MaterialIcons name="close" size={20} color="#142139" />
                                </Pressable>
                            </View>

                            <View style={styles.filterSection}>
                                <Text style={styles.filterSectionTitle}>Цена за ночь</Text>
                                <View style={styles.priceLabels}>
                                    <Text style={styles.priceLabelMin}>от {formatPrice(priceMin)}</Text>
                                    <Text style={styles.priceLabelMax}>до {formatPrice(priceMax)}</Text>
                                </View>
                                <RangeSlider
                                    min={PRICE_MIN}
                                    max={PRICE_MAX}
                                    lowValue={priceMin}
                                    highValue={priceMax}
                                    onLowChange={setPriceMin}
                                    onHighChange={setPriceMax}
                                />
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.filterSection}>
                                <Text style={styles.filterSectionTitle}>Минимальный рейтинг</Text>
                                <View style={styles.ratingRow}>
                                    <Pressable
                                        style={styles.stepBtn}
                                        onPress={() => setMinRating(value => Math.max(0, value - 1))}
                                    >
                                        <MaterialIcons name="remove" size={16} color="#164CD7" />
                                    </Pressable>
                                    <Text style={styles.ratingValue}>{minRating} из 6</Text>
                                    <Pressable
                                        style={styles.stepBtn}
                                        onPress={() => setMinRating(value => Math.min(6, value + 1))}
                                    >
                                        <MaterialIcons name="add" size={16} color="#164CD7" />
                                    </Pressable>
                                </View>
                            </View>

                            <Pressable style={styles.applyButton} onPress={applyFilters}>
                                <Text style={styles.applyButtonText}>Применить</Text>
                            </Pressable>
                        </ScrollView>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    scrollContent: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20 },
    header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
    logoBox: {
        width: 36, height: 36, backgroundColor: '#FFFFFF', borderRadius: 12,
        alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#DFE5F0',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },
    searchSummaryCard: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 15, marginBottom: 13,
    },
    searchSummaryRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    searchSummaryText: { flex: 1 },
    searchSummaryCity: { fontSize: 16, fontWeight: '700', color: '#142139', marginBottom: 4 },
    searchSummaryDates: { fontSize: 12, color: '#52617A' },
    filterButton: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#EAF0FF',
        borderRadius: 13, paddingHorizontal: 14, paddingVertical: 8, gap: 8,
    },
    filterButtonText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },
    sortCount: { fontSize: 13, fontWeight: '600', color: '#142139', marginBottom: 13 },
    error: { color: '#DC2626', marginBottom: 12 },
    hotelCard: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', overflow: 'hidden', marginBottom: 13,
    },
    hotelImage: { width: '100%', height: 134 },
    hotelInfo: { padding: 13, gap: 5 },
    hotelHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    hotelName: { flex: 1, fontSize: 16, fontWeight: '700', color: '#142139' },
    ratingBadge: { backgroundColor: '#EAF0FF', borderRadius: 7, paddingHorizontal: 7, paddingVertical: 4 },
    ratingText: { fontSize: 12, fontWeight: '700', color: '#164CD7' },
    hotelMeta: { fontSize: 11, fontWeight: '500', color: '#52617A' },
    hotelFooter: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
    priceRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4 },
    priceValue: { fontSize: 17, fontWeight: '700', color: '#142139' },
    pricePerNight: { fontSize: 11, fontWeight: '500', color: '#52617A' },
    selectButton: {
        backgroundColor: '#EAF0FF', borderRadius: 13, paddingHorizontal: 14, height: 34,
        alignItems: 'center', justifyContent: 'center',
    },
    selectButtonText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },
    modalPage: { flex: 1, backgroundColor: '#FFFFFF', paddingTop: 52 },
    modalContent: { paddingHorizontal: 20, paddingBottom: 20 },
    modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
    modalTitle: { fontSize: 23, fontWeight: '700', color: '#142139' },
    closeButton: {
        width: 35, height: 35, backgroundColor: '#F7F8FC', borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    filterSection: { marginBottom: 14 },
    filterSectionTitle: { fontSize: 15, fontWeight: '700', color: '#142139', marginBottom: 7 },
    divider: { height: 1, backgroundColor: '#DFE5F0', marginBottom: 14 },
    priceLabels: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    priceLabelMin: { fontSize: 13, color: '#52617A' },
    priceLabelMax: { fontSize: 13, fontWeight: '600', color: '#142139' },
    sliderContainer: { height: 22, position: 'relative', width: SCREEN_WIDTH - 80 },
    sliderTrack: {
        position: 'absolute', width: '100%', height: 4, backgroundColor: '#DFE5F0', borderRadius: 3, top: 9,
    },
    sliderTrackActive: {
        position: 'absolute', height: 4, backgroundColor: '#164CD7', borderRadius: 3, top: 9,
    },
    sliderThumb: {
        position: 'absolute', width: 19, height: 19, backgroundColor: '#FFFFFF',
        borderRadius: 12, borderWidth: 2, borderColor: '#164CD7', top: 2,
    },
    ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    stepBtn: {
        width: 32, height: 32, borderRadius: 10, borderWidth: 1, borderColor: '#DFE5F0',
        alignItems: 'center', justifyContent: 'center',
    },
    ratingValue: { fontSize: 15, fontWeight: '600', color: '#142139' },
    applyButton: {
        backgroundColor: '#164CD7', borderRadius: 13, height: 50,
        alignItems: 'center', justifyContent: 'center', marginTop: 10, marginBottom: 20,
    },
    applyButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});
