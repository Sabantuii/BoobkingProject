// src/app/make_booking.tsx
import { useState } from 'react';
import { sendBookingNotification } from '@/services/notifications';
import {
    View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert,
    KeyboardAvoidingView, Platform, Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import type { ComponentProps } from 'react';
import { PrimaryButton } from '@/components/primary-button';
import { CheckBox } from '@/components/check-box';

type IconName = ComponentProps<typeof MaterialIcons>['name'];
type PaymentMethod = 'card' | 'sbp';

// --- данные брони (позже придут через параметры маршрута) ---
const BOOKING = {
    hotel: 'Отель «Тихая Нева»',
    room: 'Стандарт',
    guests: 2,
    dates: '12–15 июня',
    nights: 3,
    pricePerNight: 6400,
};

const EXTRAS = [
    { key: 'breakfast', label: 'Завтрак', price: 2400 },
    { key: 'transfer', label: 'Трансфер', price: 1500 },
] as const;

function formatPrice(n: number): string {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

// --- строка "лейбл ......... сумма" в блоке стоимости ---
function PriceRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
    return (
        <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, bold && styles.priceLabelBold]}>{label}</Text>
            <Text style={[styles.priceValue, bold && styles.priceValueTotal]}>{value}</Text>
        </View>
    );
}

// --- вариант оплаты ---
function PaymentOption({
                           icon, label, active, onPress,
                       }: { icon: IconName; label: string; active: boolean; onPress: () => void }) {
    return (
        <Pressable
            style={[styles.payOption, active && styles.payOptionActive]}
            onPress={onPress}
        >
            <MaterialIcons name={icon} size={18} color="#164CD7" />
            <Text style={styles.payLabel}>{label}</Text>
            {active && <MaterialIcons name="check" size={15} color="#164CD7" />}
        </Pressable>
    );
}

export default function MakeBookingScreen() {
    const router = useRouter();

    // доп. услуги: объект флагов
    const [extras, setExtras] = useState({ breakfast: true, transfer: false });
    const [payment, setPayment] = useState<PaymentMethod>('card');

    const [name, setName] = useState('Анна Смирнова');
    const [phone, setPhone] = useState('+7 900 000-00-00');
    const [email, setEmail] = useState('anna@example.ru');

    const toggleExtra = (key: keyof typeof extras) =>
        setExtras(prev => ({ ...prev, [key]: !prev[key] }));

    // --- производные значения (аналог derivedStateOf) ---
    const roomTotal = BOOKING.pricePerNight * BOOKING.nights;
    const selectedExtras = EXTRAS.filter(e => extras[e.key]);
    const total = roomTotal + selectedExtras.reduce((sum, e) => sum + e.price, 0);

    const handlePay = async () => {
        if (!name.trim() || !phone.trim()) {
            Alert.alert('Заполните данные', 'Имя и телефон обязательны');
            return;
        }
        Alert.alert(
            'Оплата (макет)',
            `${BOOKING.hotel}\n${payment === 'card' ? 'Картой' : 'СБП'} · ${formatPrice(total)}`,
            [
                {
                    text: 'OK',
                    onPress: () => {
                        // уведомление прилетит через 2 сек
                        sendBookingNotification(BOOKING.hotel, formatPrice(total));
                        router.back();
                    },
                },
            ]
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Шапка */}
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Оформление брони</Text>
                </View>

                {/* Карточка отеля */}
                <View style={styles.hotelCard}>
                    <Text style={styles.hotelName}>{BOOKING.hotel}</Text>
                    <Text style={styles.hotelMeta}>
                        {BOOKING.room} · {BOOKING.guests} взрослых
                    </Text>
                    <View style={styles.datesRow}>
                        <MaterialIcons name="calendar-today" size={16} color="#164CD7" />
                        <Text style={styles.datesText}>
                            {BOOKING.dates} · {BOOKING.nights} ночи
                        </Text>
                    </View>
                </View>

                {/* Дополнительные услуги */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Дополнительные услуги</Text>
                    {EXTRAS.map(extra => (
                        <Pressable
                            key={extra.key}
                            style={styles.extraRow}
                            onPress={() => toggleExtra(extra.key)}
                        >
                            <CheckBox
                                checked={extras[extra.key]}
                                onToggle={() => toggleExtra(extra.key)}
                            />
                            <Text style={styles.extraLabel}>{extra.label}</Text>
                            <Text style={styles.extraPrice}>+{formatPrice(extra.price)}</Text>
                        </Pressable>
                    ))}
                </View>

                {/* Контактные данные */}
                <View style={styles.contactsBlock}>
                    <Text style={styles.sectionTitle}>Контактные данные</Text>

                    <View style={styles.fieldGroup}>
                        <Text style={styles.label}>Имя</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Введите имя"
                            placeholderTextColor="#52617A"
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    <View style={styles.fieldsRow}>
                        <View style={styles.fieldHalf}>
                            <Text style={styles.label}>Телефон</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="+7 ___ ___-__-__"
                                placeholderTextColor="#52617A"
                                keyboardType="phone-pad"
                                value={phone}
                                onChangeText={setPhone}
                            />
                        </View>
                        <View style={styles.fieldHalf}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="mail@example.ru"
                                placeholderTextColor="#52617A"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                    </View>
                </View>

                {/* Стоимость */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Стоимость</Text>

                    <PriceRow
                        label={`Номер · ${BOOKING.nights} ночи`}
                        value={formatPrice(roomTotal)}
                    />
                    {selectedExtras.map(extra => (
                        <PriceRow
                            key={extra.key}
                            label={extra.label}
                            value={formatPrice(extra.price)}
                        />
                    ))}

                    <View style={styles.divider} />
                    <PriceRow label="Итого" value={formatPrice(total)} bold />
                </View>

                {/* Способ оплаты */}
                <View style={styles.paymentBlock}>
                    <Text style={styles.cardTitle}>Способ оплаты</Text>
                    <View style={styles.payRow}>
                        <PaymentOption
                            icon="credit-card"
                            label="Карта"
                            active={payment === 'card'}
                            onPress={() => setPayment('card')}
                        />
                        <PaymentOption
                            icon="smartphone"
                            label="СБП"
                            active={payment === 'sbp'}
                            onPress={() => setPayment('sbp')}
                        />
                    </View>
                </View>
            </ScrollView>

            {/* Нижняя панель */}
            <View style={styles.bottomBar}>
                <PrimaryButton
                    title={`Оплатить ${formatPrice(total)}`}
                    onPress={handlePay}
                />
                <View style={styles.secureRow}>
                    <MaterialIcons name="lock" size={13} color="#65748D" />
                    <Text style={styles.secureText}>Безопасная оплата</Text>
                </View>
                <View style={styles.homeIndicatorContainer}>
                    <View style={styles.homeIndicator} />
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    content: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20, gap: 13 },

    // --- Шапка ---
    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 36, height: 36,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },

    // --- Карточка отеля ---
    hotelCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 5,
    },
    hotelName: { fontSize: 17, fontWeight: '700', color: '#142139' },
    hotelMeta: { fontSize: 13, fontWeight: '400', color: '#52617A' },
    datesRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
    datesText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },

    // --- Универсальная карточка ---
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 10,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#142139' },

    // --- Доп. услуги ---
    extraRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    extraLabel: { flex: 1, fontSize: 13, fontWeight: '500', color: '#142139' },
    extraPrice: { fontSize: 12, fontWeight: '600', color: '#52617A' },

    // --- Контакты ---
    contactsBlock: { gap: 8 },
    sectionTitle: { fontSize: 17, fontWeight: '700', color: '#142139' },
    fieldGroup: { gap: 5 },
    fieldsRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    fieldHalf: { flex: 1, gap: 5 },
    label: { fontSize: 12, fontWeight: '600', color: '#142139' },
    input: {
        height: 46,
        backgroundColor: '#FFFFFF',
        borderRadius: 11,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        paddingHorizontal: 13,
        fontSize: 13,
        color: '#142139',
    },

    // --- Стоимость ---
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    priceLabel: { fontSize: 13, fontWeight: '400', color: '#52617A' },
    priceLabelBold: { fontSize: 15, fontWeight: '700', color: '#142139' },
    priceValue: { fontSize: 13, fontWeight: '600', color: '#142139' },
    priceValueTotal: { fontSize: 17, fontWeight: '700' },
    divider: { height: 1, backgroundColor: '#DFE5F0' },

    // --- Оплата ---
    paymentBlock: { gap: 7 },
    payRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    payOption: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        backgroundColor: '#FFFFFF',
        borderRadius: 11,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        paddingHorizontal: 10,
        paddingVertical: 9,
    },
    payOptionActive: { backgroundColor: '#EAF0FF', borderColor: '#164CD7' },
    payLabel: { flex: 1, fontSize: 13, fontWeight: '600', color: '#142139' },

    // --- Низ ---
    bottomBar: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#DFE5F0',
        paddingHorizontal: 20,
        paddingTop: 10,
        gap: 6,
    },
    secureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
    secureText: { fontSize: 11, fontWeight: '500', color: '#52617A' },
    homeIndicatorContainer: { height: 21, alignItems: 'center', justifyContent: 'center' },
    homeIndicator: { width: 108, height: 4, backgroundColor: '#16223B', borderRadius: 8 },
});