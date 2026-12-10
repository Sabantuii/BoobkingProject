import { useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet, TextInput,
    KeyboardAvoidingView, Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { createReview } from '@/services/api';
import { errorText, routeParam } from '@/lib/format';

const RATINGS = [0, 1, 2, 3, 4, 5, 6];

export default function NewReviewScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ hotelId?: string; hotelName?: string }>();
    const hotelId = routeParam(params.hotelId);
    const hotelName = routeParam(params.hotelName);

    const [rating, setRating] = useState(5);
    const [text, setText] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        if (!hotelId) {
            setError('Не выбран отель');
            return;
        }
        setSubmitting(true);
        setError('');
        try {
            await createReview({
                hotel: hotelId,
                rating,
                text: text.trim() || undefined,
            });
            router.back();
        } catch (err) {
            setError(errorText(err));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Новый отзыв</Text>
                </View>

                <View style={styles.titleBlock}>
                    <Text style={styles.title}>{hotelName || 'Отель'}</Text>
                    <Text style={styles.subtitle}>Расскажите, как прошло ваше проживание.</Text>
                </View>

                <View style={styles.ratingCard}>
                    <Text style={styles.cardTitle}>Ваша оценка</Text>
                    <View style={styles.starsRow}>
                        {RATINGS.map(value => {
                            const active = value === rating;
                            return (
                                <Pressable
                                    key={value}
                                    style={[styles.starBox, active && styles.starBoxActive]}
                                    onPress={() => setRating(value)}
                                >
                                    <Text style={[styles.starText, active && styles.starTextActive]}>{value}</Text>
                                </Pressable>
                            );
                        })}
                    </View>
                    <Text style={styles.ratingLabel}>{rating} из 6</Text>
                </View>

                <View style={styles.fieldBlock}>
                    <Text style={styles.fieldLabel}>Комментарий</Text>
                    <TextInput
                        style={styles.textarea}
                        placeholder="Необязательно"
                        placeholderTextColor="#52617A"
                        multiline
                        textAlignVertical="top"
                        value={text}
                        onChangeText={setText}
                    />
                </View>
                {error ? <Text style={styles.error}>{error}</Text> : null}
            </ScrollView>

            <View style={styles.bottomBar}>
                <Pressable style={styles.submitBtn} onPress={handleSubmit} disabled={submitting}>
                    <Text style={styles.submitBtnText}>{submitting ? 'Отправляем...' : 'Отправить'}</Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    content: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20, gap: 13 },
    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 36, height: 36, backgroundColor: '#FFFFFF', borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },
    titleBlock: { gap: 7 },
    title: { fontSize: 30, fontWeight: '700', color: '#142139', lineHeight: 39 },
    subtitle: { fontSize: 14, color: '#52617A', lineHeight: 18 },
    ratingCard: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 15, gap: 10,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#142139' },
    starsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    starBox: {
        width: 36, height: 36, backgroundColor: '#F7F8FC', borderRadius: 10,
        alignItems: 'center', justifyContent: 'center',
    },
    starBoxActive: { backgroundColor: '#FFF3DF' },
    starText: { fontSize: 14, fontWeight: '600', color: '#65748D' },
    starTextActive: { color: '#AD6500' },
    ratingLabel: { fontSize: 12, fontWeight: '600', color: '#52617A' },
    fieldBlock: { gap: 7 },
    fieldLabel: { fontSize: 15, fontWeight: '700', color: '#142139' },
    textarea: {
        height: 126, backgroundColor: '#FFFFFF', borderRadius: 13, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 12, fontSize: 13, color: '#142139', lineHeight: 17,
    },
    error: { color: '#DC2626' },
    bottomBar: {
        backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#DFE5F0',
        paddingHorizontal: 20, paddingTop: 10, paddingBottom: 24,
    },
    submitBtn: {
        backgroundColor: '#164CD7', borderRadius: 13, height: 50,
        alignItems: 'center', justifyContent: 'center',
    },
    submitBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});
