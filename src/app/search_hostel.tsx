import { useEffect, useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet, ImageBackground, Image,
    Modal, TextInput, ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BottomNav } from '@/components/bottom-nav';
import { fetchCities } from '@/services/api';
import type { City } from '@/types/api';
import { addDays, errorText, guestsLabel, isIsoDate, isoDate } from '@/lib/format';

export default function SearchScreen() {
    const router = useRouter();
    const today = new Date();
    const [cities, setCities] = useState<City[]>([]);
    const [citiesError, setCitiesError] = useState('');
    const [loadingCities, setLoadingCities] = useState(true);
    const [city, setCity] = useState<City | null>(null);
    const [cityOpen, setCityOpen] = useState(false);
    const [datesOpen, setDatesOpen] = useState(false);
    const [dateIn, setDateIn] = useState(isoDate(addDays(today, 1)));
    const [dateOut, setDateOut] = useState(isoDate(addDays(today, 4)));
    const [draftIn, setDraftIn] = useState(dateIn);
    const [draftOut, setDraftOut] = useState(dateOut);
    const [dateError, setDateError] = useState('');
    const [guests, setGuests] = useState(2);
    const [formError, setFormError] = useState('');

    useEffect(() => {
        fetchCities()
            .then(setCities)
            .catch(error => setCitiesError(errorText(error)))
            .finally(() => setLoadingCities(false));
    }, []);

    const openDates = () => {
        setDraftIn(dateIn);
        setDraftOut(dateOut);
        setDateError('');
        setDatesOpen(true);
    };

    const saveDates = () => {
        if (!isIsoDate(draftIn) || !isIsoDate(draftOut)) {
            setDateError('Даты в формате ГГГГ-ММ-ДД');
            return;
        }
        if (draftOut <= draftIn) {
            setDateError('Выезд должен быть позже заезда');
            return;
        }
        setDateIn(draftIn);
        setDateOut(draftOut);
        setDatesOpen(false);
    };

    const search = () => {
        if (!city) {
            setFormError('Выберите город');
            return;
        }
        setFormError('');
        router.push({
            pathname: '/result_search',
            params: {
                city: city.id,
                cityName: city.city,
                dateIn,
                dateOut,
                guests: String(guests),
            },
        });
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Image source={require('../../assets/images/logo_boobking.png')} style={styles.logo} />
                    <Text style={styles.appName}>Место</Text>
                </View>

                <ImageBackground
                    source={require('../../assets/images/city.png')}
                    style={styles.banner}
                    imageStyle={styles.bannerImage}
                >
                    <View style={styles.bannerOverlay}>
                        <Text style={styles.bannerKicker}>{(city?.city ?? 'Город').toUpperCase()}</Text>
                        <Text style={styles.bannerTitle}>Найдите свой отель</Text>
                    </View>
                </ImageBackground>

                <View style={styles.searchCard}>
                    <Text style={styles.cardTitle}>Куда поедем?</Text>

                    <Pressable style={styles.row} onPress={() => setCityOpen(true)}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="location-on" size={20} color="#164CD7" />
                        </View>
                        <View style={styles.rowText}>
                            <Text style={styles.rowLabel}>Город</Text>
                            <Text style={styles.rowValue}>
                                {loadingCities ? 'Загрузка...' : city?.city ?? 'Выберите город'}
                            </Text>
                        </View>
                        <MaterialIcons name="expand-more" size={20} color="#65748D" />
                    </Pressable>

                    <Pressable style={styles.row} onPress={openDates}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="calendar-today" size={20} color="#164CD7" />
                        </View>
                        <View style={styles.rowText}>
                            <Text style={styles.rowLabel}>Заезд и выезд</Text>
                            <Text style={styles.rowValue}>{dateIn} — {dateOut}</Text>
                        </View>
                        <MaterialIcons name="expand-more" size={20} color="#65748D" />
                    </Pressable>

                    <View style={styles.row}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="person-outline" size={20} color="#164CD7" />
                        </View>
                        <View style={styles.rowText}>
                            <Text style={styles.rowLabel}>Гости</Text>
                            <Text style={styles.rowValue}>{guestsLabel(guests)}</Text>
                        </View>
                        <View style={styles.stepper}>
                            <Pressable style={styles.stepBtn} onPress={() => setGuests(value => Math.max(1, value - 1))}>
                                <MaterialIcons name="remove" size={16} color="#164CD7" />
                            </Pressable>
                            <Pressable style={styles.stepBtn} onPress={() => setGuests(value => Math.min(24, value + 1))}>
                                <MaterialIcons name="add" size={16} color="#164CD7" />
                            </Pressable>
                        </View>
                    </View>

                    {citiesError ? <Text style={styles.error}>{citiesError}</Text> : null}
                    {formError ? <Text style={styles.error}>{formError}</Text> : null}

                    <Pressable style={styles.findButton} onPress={search}>
                        <MaterialIcons name="search" size={18} color="#FFFFFF" />
                        <Text style={styles.findButtonText}>Найти отели</Text>
                    </Pressable>
                </View>
            </ScrollView>

            <BottomNav />

            <Modal visible={cityOpen} animationType="slide" onRequestClose={() => setCityOpen(false)}>
                <View style={styles.modalScreen}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Город</Text>
                        <Pressable onPress={() => setCityOpen(false)}>
                            <MaterialIcons name="close" size={22} color="#142139" />
                        </Pressable>
                    </View>
                    {loadingCities ? <ActivityIndicator color="#164CD7" /> : null}
                    <ScrollView>
                        {cities.map(item => (
                            <Pressable
                                key={item.id}
                                style={styles.cityRow}
                                onPress={() => {
                                    setCity(item);
                                    setCityOpen(false);
                                    setFormError('');
                                }}
                            >
                                <Text style={styles.cityName}>{item.city}</Text>
                                {item.expand?.country?.name ? (
                                    <Text style={styles.cityCountry}>{item.expand.country.name}</Text>
                                ) : null}
                            </Pressable>
                        ))}
                    </ScrollView>
                </View>
            </Modal>

            <Modal visible={datesOpen} transparent animationType="fade" onRequestClose={() => setDatesOpen(false)}>
                <View style={styles.dateOverlay}>
                    <View style={styles.dateCard}>
                        <Text style={styles.modalTitle}>Даты</Text>
                        <Text style={styles.dateHint}>Формат ГГГГ-ММ-ДД</Text>
                        <Text style={styles.rowLabel}>Заезд</Text>
                        <TextInput
                            style={styles.dateInput}
                            value={draftIn}
                            onChangeText={setDraftIn}
                            autoCapitalize="none"
                            placeholder="2027-08-01"
                        />
                        <Text style={styles.rowLabel}>Выезд</Text>
                        <TextInput
                            style={styles.dateInput}
                            value={draftOut}
                            onChangeText={setDraftOut}
                            autoCapitalize="none"
                            placeholder="2027-08-04"
                        />
                        {dateError ? <Text style={styles.error}>{dateError}</Text> : null}
                        <Pressable style={styles.findButton} onPress={saveDates}>
                            <Text style={styles.findButtonText}>Сохранить</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20 },
    header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 },
    logo: { width: 48, height: 48, borderRadius: 14 },
    appName: { fontSize: 23, fontWeight: '700', color: '#142139' },
    banner: {
        height: 248,
        borderRadius: 18,
        overflow: 'hidden',
        marginBottom: 13,
        justifyContent: 'flex-end',
    },
    bannerImage: { borderRadius: 18 },
    bannerOverlay: { padding: 17 },
    bannerKicker: { color: '#DFE9FF', fontSize: 10, fontWeight: '700', letterSpacing: 0.5, marginBottom: 7 },
    bannerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
    searchCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 9,
    },
    cardTitle: { fontSize: 18, fontWeight: '700', color: '#142139', marginBottom: 4 },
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
    rowLabel: { fontSize: 11, fontWeight: '500', color: '#52617A', marginBottom: 4 },
    rowValue: { fontSize: 13, fontWeight: '600', color: '#142139' },
    stepper: { flexDirection: 'row', gap: 8 },
    stepBtn: {
        width: 29, height: 29,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 1, borderColor: '#DFE5F0',
    },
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
    error: { color: '#DC2626', fontSize: 13 },
    modalScreen: { flex: 1, backgroundColor: '#F7F8FB', paddingTop: 56, paddingHorizontal: 20 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    modalTitle: { fontSize: 22, fontWeight: '700', color: '#142139' },
    cityRow: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#DFE5F0',
    },
    cityName: { fontSize: 16, fontWeight: '600', color: '#142139' },
    cityCountry: { fontSize: 12, color: '#52617A', marginTop: 2 },
    dateOverlay: {
        flex: 1,
        backgroundColor: 'rgba(16, 30, 58, 0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    dateCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 16,
        gap: 6,
    },
    dateHint: { fontSize: 12, color: '#52617A', marginBottom: 8 },
    dateInput: {
        backgroundColor: '#F7F8FC',
        borderRadius: 12,
        height: 48,
        paddingHorizontal: 12,
        marginBottom: 8,
        color: '#142139',
    },
});
