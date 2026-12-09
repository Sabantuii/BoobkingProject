// src/app/search.tsx
import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, ImageBackground, Alert, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // ← вместо Link

export default function SearchScreen() {
    const router = useRouter();

    const [city, setCity] = useState('Санкт-Петербург');
    const [dates, setDates] = useState('12 июн — 15 июн');
    const [guests, setGuests] = useState(2);

    const handleGuestsChange = (delta: number) => {
        setGuests(prev => Math.max(1, prev + delta));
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
                    <Image source={require('../../assets/images/logo_boobking.png')} style={styles.logo} />
                    <Text style={styles.appName}>Место</Text>
                </View>

                {/* Баннер с городом */}
                <ImageBackground
                    source={require('../../assets/images/city.png')}
                    style={styles.banner}
                    imageStyle={styles.bannerImage}
                >
                    <View style={styles.bannerOverlay}>
                        <Text style={styles.bannerKicker}>{city.toUpperCase()}</Text>
                        <Text style={styles.bannerTitle}>Найдите свой отель</Text>
                    </View>
                </ImageBackground>

                {/* Карточка поиска */}
                <View style={styles.searchCard}>
                    <Text style={styles.cardTitle}>Куда поедем?</Text>

                    <Pressable style={styles.row} onPress={() => Alert.alert('Выбор города', 'Здесь будет модалка')}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="location-on" size={20} color="#164CD7" />
                        </View>
                        <View style={styles.rowText}>
                            <Text style={styles.rowLabel}>Город</Text>
                            <Text style={styles.rowValue}>{city}</Text>
                        </View>
                        <MaterialIcons name="expand-more" size={20} color="#65748D" />
                    </Pressable>

                    <Pressable style={styles.row} onPress={() => Alert.alert('Выбор дат', 'Здесь будет календарь')}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="calendar-today" size={20} color="#164CD7" />
                        </View>
                        <View style={styles.rowText}>
                            <Text style={styles.rowLabel}>Заезд и выезд</Text>
                            <Text style={styles.rowValue}>{dates}</Text>
                        </View>
                        <MaterialIcons name="expand-more" size={20} color="#65748D" />
                    </Pressable>

                    <View style={styles.row}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="person-outline" size={20} color="#164CD7" />
                        </View>
                        <View style={styles.rowText}>
                            <Text style={styles.rowLabel}>Гости</Text>
                            <Text style={styles.rowValue}>
                                {guests} {guests === 1 ? 'взрослый' : 'взрослых'}
                            </Text>
                        </View>
                        <View style={styles.stepper}>
                            <Pressable style={styles.stepBtn} onPress={() => handleGuestsChange(-1)}>
                                <MaterialIcons name="remove" size={16} color="#164CD7" />
                            </Pressable>
                            <Pressable style={styles.stepBtn} onPress={() => handleGuestsChange(1)}>
                                <MaterialIcons name="add" size={16} color="#164CD7" />
                            </Pressable>
                        </View>
                    </View>

                    <Pressable
                        style={styles.findButton}
                        onPress={() => router.push("/result_search")}
                    >
                        <MaterialIcons name="search" size={18} color="#FFFFFF" />
                        <Text style={styles.findButtonText}>Найти отели</Text>
                    </Pressable>
                </View>
            </ScrollView>

            {/* ===== Нижнее меню: три равные колонки на Pressable ===== */}
            <View style={styles.bottomBar}>
                <View style={styles.tabs}>
                    {/* Поиск — активный */}
                    <Pressable
                        style={styles.tabItem}
                        onPress={() => router.push('/result_search')}
                    >
                        <View style={styles.activeTabIcon}>
                            <MaterialIcons name="search" size={20} color="#164CD7" />
                        </View>
                        <Text style={styles.activeTabText}>Поиск</Text>
                    </Pressable>

                    {/* Брони */}
                    <Pressable style={styles.tabItem} onPress={() => router.push('/bookings')}>
                        <View style={styles.tabIcon}>
                            <MaterialIcons name="event" size={20} color="#52617A" />
                        </View>
                        <Text style={styles.tabText}>Брони</Text>
                    </Pressable>

                    {/* Профиль */}
                    <Pressable style={styles.tabItem} onPress={() => router.push('/profile')}>
                        <View style={styles.tabIcon}>
                            <MaterialIcons name="person-outline" size={20} color="#52617A" />
                        </View>
                        <Text style={styles.tabText}>Профиль</Text>
                    </Pressable>
                </View>

                <View style={styles.homeIndicatorContainer}>
                    <View style={styles.homeIndicator} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20 },

    // --- Шапка ---
    header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
    logo: { width: 48, height: 48, borderRadius: 14 },
    appName: { fontSize: 23, fontWeight: '700', color: '#142139' },

    // --- Баннер ---
    banner: {
        height: 248,
        borderRadius: 18,
        overflow: 'hidden',
        marginBottom: 13,
        justifyContent: 'flex-end',
    },
    bannerImage: { borderRadius: 18 },
    bannerOverlay: {
        padding: 17,
        backgroundColor: 'rgba(16, 30, 58, 0)',
    },
    bannerKicker: { color: '#DFE9FF', fontSize: 10, fontWeight: '700', letterSpacing: 0.5, marginBottom: 7 },
    bannerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },

    // --- Карточка поиска ---
    searchCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 9,
    },
    cardTitle: { fontSize: 18, fontWeight: '700', color: '#142139', marginBottom: 4 },

    // --- Строки выбора ---
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F7F8FC',
        borderRadius: 11,
        paddingVertical: 8,
        paddingHorizontal: 10,
        gap: 10,
    },
    iconBox: {
        width: 33, height: 33,
        backgroundColor: '#EAF0FF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    rowText: { flex: 1, gap: 2 },
    rowLabel: { fontSize: 11, fontWeight: '500', color: '#52617A' },
    rowValue: { fontSize: 13, fontWeight: '600', color: '#142139' },

    // --- Степпер ---
    stepper: { flexDirection: 'row', gap: 8 },
    stepBtn: {
        width: 29, height: 29,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 1, borderColor: '#DFE5F0',
    },

    // --- Кнопка Найти ---
    findButton: {
        flexDirection: 'row',
        backgroundColor: '#164CD7',
        borderRadius: 13,
        height: 50,
        alignItems: 'center', justifyContent: 'center',
        gap: 8,
        marginTop: 5,
    },
    findButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },

    // --- Нижнее меню ---
    bottomBar: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#DFE5F0',
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: 13,
        paddingTop: 7,
        paddingBottom: 7,
    },
    tabItem: {
        flex: 1,              // ← теперь работает: Pressable — это View
        alignItems: 'center',
        gap: 5,
    },
    activeTabIcon: {
        width: 52, height: 30,
        backgroundColor: '#EAF0FF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    tabIcon: {
        width: 52, height: 30,
        alignItems: 'center', justifyContent: 'center',
    },
    activeTabText: { fontSize: 11, fontWeight: '600', color: '#164CD7' },
    tabText: { fontSize: 11, fontWeight: '600', color: '#52617A' },
    homeIndicatorContainer: { height: 21, alignItems: 'center', justifyContent: 'center' },
    homeIndicator: { width: 108, height: 4, backgroundColor: '#16223B', borderRadius: 8 },
});