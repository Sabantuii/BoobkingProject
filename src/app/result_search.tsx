// src/app/result_search.tsx
import { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Image, Modal, PanResponder, Dimensions, Animated } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type Hotel = {
    id: number;
    name: string;
    rating: number;
    stars: number;
    district: string;
    distance: string;
    price: number;
    image: any;
};

const HOTELS: Hotel[] = [
    {
        id: 1,
        name: 'Отель «Тихая Нева»',
        rating: 9.2,
        stars: 4,
        district: 'Центр',
        distance: '0,8 км до Невского',
        price: 6400,
        image: require('../../assets/images/hostel1.png'),
    },
    {
        id: 2,
        name: 'Отель «Северный свет»',
        rating: 8.8,
        stars: 3,
        district: 'Литейный округ',
        distance: '1,4 км до центра',
        price: 4900,
        image: require('../../assets/images/hostel2.png'),
    },
    {
        id: 3,
        name: 'Отель «Северный свет»',
        rating: 8.8,
        stars: 3,
        district: 'Литейный округ',
        distance: '1,4 км до центра',
        price: 4900,
        image: require('../../assets/images/hostel1.png'),
    },
    {
        id: 4,
        name: 'Отель «Северный свет»',
        rating: 8.8,
        stars: 3,
        district: 'Литейный округ',
        distance: '1,4 км до центра',
        price: 4900,
        image: require('../../assets/images/hostel2.png'),
    },
    {
        id: 5,
        name: 'Отель «Северный свет»',
        rating: 8.8,
        stars: 3,
        district: 'Литейный округ',
        distance: '1,4 км до центра',
        price: 4900,
        image: require('../../assets/images/hostel1.png'),
    },
];

function formatPrice(n: number): string {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

function starsText(n: number): string {
    return '★'.repeat(n);
}

// ================= КОМПОНЕНТ RANGE SLIDER =================
function RangeSlider(props: {
    min: number;
    max: number;
    lowValue: number;
    highValue: number;
    onLowChange: (v: number) => void;
    onHighChange: (v: number) => void;
}) {
    const { min, max, lowValue, highValue, onLowChange, onHighChange } = props;
    const sliderWidth = SCREEN_WIDTH - 80;

    const valueToPosition = (value: number) => {
        return ((value - min) / (max - min)) * (sliderWidth - 19);
    };

    const positionToValue = (position: number) => {
        const clamped = Math.max(0, Math.min(sliderWidth - 19, position));
        return Math.round(min + (clamped / (sliderWidth - 19)) * (max - min));
    };

    const lowPanResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: (evt) => {
                const newPosition = evt.nativeEvent.locationX;
                const newValue = positionToValue(newPosition);
                if (newValue < highValue - 500) {
                    onLowChange(newValue);
                }
            },
        })
    ).current;

    const highPanResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: (evt) => {
                const newPosition = evt.nativeEvent.locationX;
                const newValue = positionToValue(newPosition);
                if (newValue > lowValue + 500) {
                    onHighChange(newValue);
                }
            },
        })
    ).current;

    const lowPosition = valueToPosition(lowValue);
    const highPosition = valueToPosition(highValue);

    return (
        <View style={styles.sliderContainer}>
            <View style={styles.sliderTrack} />
            <View
                style={[
                    styles.sliderTrackActive,
                    { left: lowPosition, width: highPosition - lowPosition },
                ]}
            />
            <View style={[styles.sliderThumb, { left: lowPosition }]} {...lowPanResponder.panHandlers} />
            <View style={[styles.sliderThumb, { left: highPosition }]} {...highPanResponder.panHandlers} />
        </View>
    );
}

// ================= КОМПОНЕНТ ЧЕКБОКСА =================
function Checkbox(props: { checked: boolean; label: string; onPress: () => void }) {
    return (
        <Pressable style={styles.checkboxItem} onPress={props.onPress}>
            <View style={[styles.checkboxBox, props.checked && styles.checkboxBoxActive]}>
                {props.checked && <MaterialIcons name="check" size={14} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>{props.label}</Text>
        </Pressable>
    );
}

// ================= ЭКРАН =================
export default function ResultSearchScreen() {
    const router = useRouter();
    const [visibleCount, setVisibleCount] = useState(HOTELS.length);
    const [filterModalVisible, setFilterModalVisible] = useState(false);

    // Анимации для плавного появления
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(800)).current;

    const [priceMin, setPriceMin] = useState(3000);
    const [priceMax, setPriceMax] = useState(12000);
    const [selectedStars, setSelectedStars] = useState<number[]>([4]);

    const visibleHotels = HOTELS.slice(0, visibleCount);

    // Анимация открытия модалки
    const openModal = () => {
        setFilterModalVisible(true);
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                friction: 12,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();
    };

    // Анимация закрытия модалки
    const closeModal = () => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 800,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start(() => setFilterModalVisible(false));
    };

    // PanResponder для тяги шторки вниз
    const sheetPanResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: (_, gestureState) => {
                // Только если тянут вниз
                return gestureState.dy > 10;
            },
            onPanResponderMove: (_, gestureState) => {
                if (gestureState.dy > 0) {
                    slideAnim.setValue(gestureState.dy);
                    fadeAnim.setValue(1 - gestureState.dy / 800);
                }
            },
            onPanResponderRelease: (_, gestureState) => {
                if (gestureState.dy > 150) {
                    // Если протащили больше 150px — закрываем
                    closeModal();
                } else {
                    // Иначе возвращаем на место
                    Animated.spring(slideAnim, {
                        toValue: 0,
                        friction: 12,
                        tension: 40,
                        useNativeDriver: true,
                    }).start();
                    Animated.timing(fadeAnim, {
                        toValue: 1,
                        duration: 200,
                        useNativeDriver: true,
                    }).start();
                }
            },
        })
    ).current;

    const toggleStar = (star: number) => {
        setSelectedStars(prev =>
            prev.includes(star) ? prev.filter(s => s !== star) : [...prev, star]
        );
    };


    const applyFilters = () => {
        console.log('Применить фильтры:', { priceMin, priceMax, selectedStars });
        closeModal();
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Шапка */}
                <View style={styles.header}>
                    <Pressable style={styles.logoBox} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Результаты поиска</Text>
                </View>

                {/* Карточка параметров поиска + Фильтр */}
                <View style={styles.searchSummaryCard}>
                    <View style={styles.searchSummaryRow}>
                        <View style={styles.searchSummaryText}>
                            <Text style={styles.searchSummaryCity}>Санкт-Петербург</Text>
                            <Text style={styles.searchSummaryDates}>12–15 июня · 2 взрослых</Text>
                        </View>
                        <Pressable style={styles.filterButton} onPress={openModal}>
                            <MaterialIcons name="tune" size={18} color="#164CD7" />
                            <Text style={styles.filterButtonText}>Фильтр</Text>
                        </Pressable>
                    </View>
                </View>

                {/* Сортировка */}
                <View style={styles.sortRow}>
                    <Text style={styles.sortCount}>Найдено 24 отеля</Text>
                    <Pressable style={styles.sortButton}>
                        <Text style={styles.sortText}>По популярности</Text>
                        <MaterialIcons name="expand-more" size={14} color="#65748D" />
                    </Pressable>
                </View>

                {/* Список отелей */}
                {visibleHotels.map(hotel => (
                    <View key={hotel.id} style={styles.hotelCard}>
                        <Image source={hotel.image} style={styles.hotelImage} resizeMode="cover" />
                        <View style={styles.hotelInfo}>
                            <View style={styles.hotelHeader}>
                                <Text style={styles.hotelName} numberOfLines={1}>
                                    {hotel.name}
                                </Text>
                                <View style={styles.ratingBadge}>
                                    <Text style={styles.ratingText}>
                                        {hotel.rating.toFixed(1).replace('.', ',')}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.hotelMeta}>
                                {starsText(hotel.stars)}  ·  {hotel.district}  ·  {hotel.distance}
                            </Text>
                            <View style={styles.hotelFooter}>
                                <View style={styles.priceRow}>
                                    <Text style={styles.priceValue}>{formatPrice(hotel.price)}</Text>
                                    <Text style={styles.pricePerNight}>/ ночь</Text>
                                </View>
                                <Pressable style={styles.selectButton} onPress={() => router.push('/hotel')}>
                                    <Text style={styles.selectButtonText}>Выбрать</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                ))}

                {/* Загрузить еще */}
                {visibleCount < HOTELS.length && (
                    <Pressable
                        style={styles.loadMoreButton}
                        onPress={() => setVisibleCount(c => c + 5)}
                    >
                        <Text style={styles.loadMoreText}>Загрузить еще</Text>
                    </Pressable>
                )}
            </ScrollView>

            {/* Home indicator */}
            <View style={styles.homeIndicatorContainer}>
                <View style={styles.homeIndicator} />
            </View>

            {/* ================= МОДАЛКА ФИЛЬТРОВ С АНИМАЦИЕЙ ================= */}
            {filterModalVisible && (
                <Modal
                    visible={filterModalVisible}
                    transparent
                    animationType="none" // отключаем нативную анимацию, используем свою
                    onRequestClose={closeModal}
                >
                    {/* Затемнённый фон с плавной анимацией */}
                    <Animated.View
                        style={[
                            styles.modalOverlay,
                            { opacity: fadeAnim },
                        ]}
                    >
                        <Pressable style={StyleSheet.absoluteFill} onPress={closeModal} />
                    </Animated.View>

                    {/* Шторка снизу с анимацией появления и тягой */}
                    <Animated.View
                        style={[
                            styles.modalSheet,
                            { transform: [{ translateY: slideAnim }] },
                        ]}
                        {...sheetPanResponder.panHandlers}
                    >
                        {/* Полоска-ручка */}
                        <View style={styles.modalHandleContainer}>
                            <View style={styles.modalHandle} />
                        </View>

                        <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
                            {/* Заголовок + крестик */}
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Фильтры</Text>
                                <Pressable style={styles.closeButton} onPress={closeModal}>
                                    <MaterialIcons name="close" size={20} color="#142139" />
                                </Pressable>
                            </View>

                            {/* Цена за ночь */}
                            <View style={styles.filterSection}>
                                <Text style={styles.filterSectionTitle}>Цена за ночь</Text>
                                <View style={styles.priceLabels}>
                                    <Text style={styles.priceLabelMin}>от {formatPrice(priceMin)}</Text>
                                    <Text style={styles.priceLabelMax}>до {formatPrice(priceMax)}</Text>
                                </View>
                                <RangeSlider
                                    min={1000}
                                    max={20000}
                                    lowValue={priceMin}
                                    highValue={priceMax}
                                    onLowChange={setPriceMin}
                                    onHighChange={setPriceMax}
                                />
                            </View>

                            <View style={styles.divider} />

                            {/* Звёздность */}
                            <View style={styles.filterSection}>
                                <Text style={styles.filterSectionTitle}>Звездность</Text>
                                <View style={styles.checkboxRow}>
                                    <Checkbox
                                        checked={selectedStars.includes(3)}
                                        label="3 звезды"
                                        onPress={() => toggleStar(3)}
                                    />
                                    <Checkbox
                                        checked={selectedStars.includes(4)}
                                        label="4 звезды"
                                        onPress={() => toggleStar(4)}
                                    />
                                    <Checkbox
                                        checked={selectedStars.includes(5)}
                                        label="5 звезд"
                                        onPress={() => toggleStar(5)}
                                    />
                                </View>
                            </View>

                            <View style={styles.divider} />

                            {/* Кнопка Применить */}
                            <Pressable style={styles.applyButton} onPress={applyFilters}>
                                <Text style={styles.applyButtonText}>Применить</Text>
                            </Pressable>
                        </ScrollView>

                        {/* Home indicator внутри модалки */}
                        <View style={styles.modalHomeIndicatorContainer}>
                            <View style={styles.modalHomeIndicator} />
                        </View>
                    </Animated.View>
                </Modal>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20 },

    // --- Шапка ---
    header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
    logoBox: {
        width: 36, height: 36,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 1, borderColor: '#DFE5F0',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },

    // --- Карточка параметров поиска ---
    searchSummaryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        marginBottom: 13,
    },
    searchSummaryRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    searchSummaryText: { flex: 1 },
    searchSummaryCity: { fontSize: 16, fontWeight: '700', color: '#142139', marginBottom: 4 },
    searchSummaryDates: { fontSize: 12, fontWeight: '400', color: '#52617A' },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EAF0FF',
        borderRadius: 13,
        paddingHorizontal: 14,
        paddingVertical: 8,
        gap: 8,
    },
    filterButtonText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },

    // --- Сортировка ---
    sortRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 13,
    },
    sortCount: { fontSize: 13, fontWeight: '600', color: '#142139' },
    sortButton: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    sortText: { fontSize: 11, fontWeight: '500', color: '#52617A' },

    // --- Карточка отеля ---
    hotelCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        overflow: 'hidden',
        marginBottom: 13,
    },
    hotelImage: { width: '100%', height: 134 },
    hotelInfo: { padding: 13, gap: 5 },
    hotelHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    hotelName: { flex: 1, fontSize: 16, fontWeight: '700', color: '#142139' },
    ratingBadge: {
        backgroundColor: '#EAF0FF',
        borderRadius: 7,
        paddingHorizontal: 7,
        paddingVertical: 4,
    },
    ratingText: { fontSize: 12, fontWeight: '700', color: '#164CD7' },
    hotelMeta: { fontSize: 11, fontWeight: '500', color: '#52617A' },
    hotelFooter: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
    priceRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4 },
    priceValue: { fontSize: 17, fontWeight: '700', color: '#142139' },
    pricePerNight: { fontSize: 11, fontWeight: '500', color: '#52617A' },
    selectButton: {
        backgroundColor: '#EAF0FF',
        borderRadius: 13,
        paddingHorizontal: 14,
        height: 34,
        alignItems: 'center', justifyContent: 'center',
    },
    selectButtonText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },

    // --- Загрузить еще ---
    loadMoreButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        height: 42,
        alignItems: 'center', justifyContent: 'center',
        marginTop: 4,
    },
    loadMoreText: { fontSize: 14, fontWeight: '600', color: '#164CD7' },

    // --- Home indicator ---
    homeIndicatorContainer: { height: 21, alignItems: 'center', justifyContent: 'center' },
    homeIndicator: { width: 108, height: 4, backgroundColor: '#16223B', borderRadius: 8 },

    // ================= МОДАЛКА ФИЛЬТРОВ =================
    modalOverlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: 'rgba(16, 30, 58, 0.5)',
    },
    modalSheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        maxHeight: '80%',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    modalHandleContainer: {
        height: 21,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalHandle: {
        width: 34,
        height: 4,
        backgroundColor: '#B6C3D8',
        borderRadius: 4,
    },
    modalContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    modalTitle: {
        fontSize: 23,
        fontWeight: '700',
        color: '#142139',
    },
    closeButton: {
        width: 35,
        height: 35,
        backgroundColor: '#F7F8FC',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // --- Секции фильтров ---
    filterSection: {
        marginBottom: 14,
    },
    filterSectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#142139',
        marginBottom: 7,
    },
    divider: {
        height: 1,
        backgroundColor: '#DFE5F0',
        marginBottom: 14,
    },

    // --- Price slider ---
    priceLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    priceLabelMin: {
        fontSize: 13,
        fontWeight: '400',
        color: '#52617A',
    },
    priceLabelMax: {
        fontSize: 13,
        fontWeight: '600',
        color: '#142139',
    },
    sliderContainer: {
        height: 22,
        position: 'relative',
        width: 350,
    },
    sliderTrack: {
        position: 'absolute',
        width: '100%',
        height: 4,
        backgroundColor: '#DFE5F0',
        borderRadius: 3,
        top: 9,
    },
    sliderTrackActive: {
        position: 'absolute',
        height: 4,
        backgroundColor: '#164CD7',
        borderRadius: 3,
        top: 9,
    },
    sliderThumb: {
        position: 'absolute',
        width: 19,
        height: 19,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#164CD7',
        top: 2,
    },

    // --- Checkboxes ---
    checkboxRow: {
        flexDirection: 'row',
        gap: 10,
    },
    checkboxItem: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    checkboxBox: {
        width: 20,
        height: 20,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#A6B3C9',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxBoxActive: {
        backgroundColor: '#164CD7',
        borderColor: '#164CD7',
    },
    checkboxLabel: {
        flex: 1,
        fontSize: 13,
        fontWeight: '500',
        color: '#142139',
    },

    // --- Кнопка Применить ---
    applyButton: {
        backgroundColor: '#164CD7',
        borderRadius: 13,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    applyButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },

    // --- Home indicator в модалке ---
    modalHomeIndicatorContainer: {
        height: 21,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalHomeIndicator: {
        width: 108,
        height: 4,
        backgroundColor: '#16223B',
        borderRadius: 8,
    },
});