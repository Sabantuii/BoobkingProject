import { useEffect, useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet, ActivityIndicator,
    KeyboardAvoidingView, Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PrimaryButton } from '@/components/primary-button';
import { CheckBox } from '@/components/check-box';
import { createBooking, fetchHotel, quoteBooking } from '@/services/api';
import { sendBookingNotification } from '@/services/notifications';
import type { BookingQuote, Feature } from '@/types/api';
import { errorText, formatPrice, formatStay, guestsLabel, nightsLabel, routeParam } from '@/lib/format';

export default function MakeBookingScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{
        hotelId?: string;
        roomTypeId?: string;
        hotelName?: string;
        roomTitle?: string;
        dateIn?: string;
        dateOut?: string;
        guests?: string;
    }>();
    const hotelId = routeParam(params.hotelId);
    const roomTypeId = routeParam(params.roomTypeId);
    const hotelName = routeParam(params.hotelName);
    const roomTitle = routeParam(params.roomTitle);
    const dateIn = routeParam(params.dateIn);
    const dateOut = routeParam(params.dateOut);
    const guests = Number(routeParam(params.guests)) || 1;

    const [extras, setExtras] = useState<Feature[]>([]);
    const [selected, setSelected] = useState<string[]>([]);
    const [quote, setQuote] = useState<BookingQuote | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!hotelId) return;
        fetchHotel(hotelId)
            .then(hotel => setExtras(hotel.features.filter(feature => feature.isExtra)))
            .catch(() => setExtras([]));
    }, [hotelId]);

    const draftReady = Boolean(hotelId && roomTypeId && dateIn && dateOut);

    useEffect(() => {
        if (!draftReady) return;
        let active = true;
        quoteBooking({
            hotel: hotelId,
            roomType: roomTypeId,
            date_in: dateIn,
            date_out: dateOut,
            guestsNumber: guests,
            features: selected.length ? selected : undefined,
        })
            .then(result => {
                if (active) {
                    setQuote(result);
                    setError('');
                }
            })
            .catch(err => {
                if (active) setError(errorText(err));
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [draftReady, hotelId, roomTypeId, dateIn, dateOut, guests, selected]);

    const toggle = (id: string) => {
        setLoading(true);
        setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
    };

    const confirm = async () => {
        if (!quote) return;
        setSubmitting(true);
        setError('');
        try {
            const booking = await createBooking({
                hotel: hotelId,
                roomType: roomTypeId,
                date_in: dateIn,
                date_out: dateOut,
                guestsNumber: guests,
                features: selected.length ? selected : undefined,
            });
            void sendBookingNotification(booking.hotelName, formatPrice(booking.total));
            router.replace('/booking');
        } catch (err) {
            setError(errorText(err));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Оформление брони</Text>
                </View>

                <View style={styles.hotelCard}>
                    <Text style={styles.hotelName}>{hotelName}</Text>
                    <Text style={styles.hotelMeta}>{roomTitle} · {guestsLabel(guests)}</Text>
                    <View style={styles.datesRow}>
                        <MaterialIcons name="calendar-today" size={16} color="#164CD7" />
                        <Text style={styles.datesText}>
                            {formatStay(dateIn, dateOut)}
                            {quote ? ` · ${nightsLabel(quote.nights)}` : ''}
                        </Text>
                    </View>
                </View>

                {extras.length > 0 ? (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Дополнительные услуги</Text>
                        <Text style={styles.hint}>В стоимость не входят</Text>
                        {extras.map(extra => (
                            <Pressable key={extra.id} style={styles.extraRow} onPress={() => toggle(extra.id)}>
                                <CheckBox checked={selected.includes(extra.id)} onToggle={() => toggle(extra.id)} />
                                <Text style={styles.extraLabel}>{extra.title}</Text>
                            </Pressable>
                        ))}
                    </View>
                ) : null}

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Стоимость</Text>
                    {!draftReady ? <Text style={styles.error}>Не хватает данных брони</Text> : null}
                    {loading && draftReady ? <ActivityIndicator color="#164CD7" /> : null}
                    {quote ? (
                        <>
                            <View style={styles.priceRow}>
                                <Text style={styles.priceLabel}>
                                    Номер · {nightsLabel(quote.nights)}
                                </Text>
                                <Text style={styles.priceValue}>{formatPrice(quote.nights * quote.price)}</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={styles.priceRow}>
                                <Text style={[styles.priceLabel, styles.priceLabelBold]}>Итого</Text>
                                <Text style={styles.priceValueTotal}>{formatPrice(quote.total)}</Text>
                            </View>
                        </>
                    ) : null}
                    {error ? <Text style={styles.error}>{error}</Text> : null}
                </View>
            </ScrollView>

            <View style={styles.bottomBar}>
                <PrimaryButton
                    title={quote ? `Забронировать ${formatPrice(quote.total)}` : 'Забронировать'}
                    onPress={confirm}
                    disabled={!quote || submitting || loading}
                />
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    content: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 24, gap: 13 },
    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 36, height: 36, backgroundColor: '#FFFFFF', borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },
    hotelCard: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 15, gap: 6,
    },
    hotelName: { fontSize: 18, fontWeight: '700', color: '#142139' },
    hotelMeta: { fontSize: 13, color: '#52617A' },
    datesRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    datesText: { fontSize: 13, color: '#142139' },
    card: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 15, gap: 10,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#142139' },
    hint: { fontSize: 12, color: '#52617A', marginTop: -4 },
    extraRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    extraLabel: { fontSize: 14, color: '#142139' },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    priceLabel: { fontSize: 14, color: '#52617A' },
    priceLabelBold: { fontWeight: '700', color: '#142139' },
    priceValue: { fontSize: 14, color: '#142139' },
    priceValueTotal: { fontSize: 18, fontWeight: '700', color: '#142139' },
    divider: { height: 1, backgroundColor: '#DFE5F0' },
    error: { color: '#DC2626', fontSize: 13 },
    bottomBar: {
        backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#DFE5F0',
        paddingHorizontal: 20, paddingTop: 10, paddingBottom: 24,
    },
});
