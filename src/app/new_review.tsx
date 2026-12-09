// src/app/new_review.tsx
import { useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert,
    KeyboardAvoidingView, Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Подписи к оценке — как derivedStateOf в Compose
const RATING_LABELS = ['Плохо', 'Так себе', 'Нормально', 'Хорошо', 'Отлично'];
const MAX_PHOTOS = 5;

export default function NewReviewScreen() {
    const router = useRouter();

    const [rating, setRating] = useState(4);
    const [comment, setComment] = useState('');
    const [photosCount, setPhotosCount] = useState(0);

    const addPhoto = () => {
        // Позже здесь будет expo-image-picker
        if (photosCount >= MAX_PHOTOS) {
            Alert.alert('Лимит', `Можно добавить не больше ${MAX_PHOTOS} фотографий`);
            return;
        }
        setPhotosCount(c => c + 1);
    };

    const handleSubmit = () => {
        if (comment.trim().length === 0) {
            Alert.alert('Пустой комментарий', 'Расскажите, как прошло проживание');
            return;
        }
        Alert.alert('Отправлено (макет)', `Оценка: ${rating}/5\nФото: ${photosCount}`);
        router.back();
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
                    <Text style={styles.headerTitle}>Новый отзыв</Text>
                </View>

                {/* Заголовок */}
                <View style={styles.titleBlock}>
                    <Text style={styles.title}>Отель «Тихая Нева»</Text>
                    <Text style={styles.subtitle}>Расскажите, как прошло ваше проживание.</Text>
                </View>

                {/* Карточка оценки */}
                <View style={styles.ratingCard}>
                    <Text style={styles.cardTitle}>Ваша оценка</Text>

                    <View style={styles.starsRow}>
                        {[1, 2, 3, 4, 5].map(star => {
                            const active = star <= rating;
                            return (
                                <Pressable
                                    key={star}
                                    style={[styles.starBox, active && styles.starBoxActive]}
                                    onPress={() => setRating(star)}
                                >
                                    <MaterialIcons
                                        name={active ? 'star' : 'star-border'}
                                        size={21}
                                        color={active ? '#AD6500' : '#65748D'}
                                    />
                                </Pressable>
                            );
                        })}
                    </View>

                    <Text style={styles.ratingLabel}>
                        {rating} из 5 · {RATING_LABELS[rating - 1]}
                    </Text>
                </View>

                {/* Комментарий */}
                <View style={styles.fieldBlock}>
                    <Text style={styles.fieldLabel}>Комментарий</Text>
                    <TextInput
                        style={styles.textarea}
                        placeholder="Что вам понравилось? Что можно улучшить?"
                        placeholderTextColor="#52617A"
                        multiline
                        textAlignVertical="top"
                        value={comment}
                        onChangeText={setComment}
                    />
                </View>

                {/* Фотографии */}
                <View style={styles.fieldBlock}>
                    <Text style={styles.fieldLabel}>Фотографии</Text>
                    <Text style={styles.fieldHint}>
                        По желанию · до {MAX_PHOTOS} фотографий
                        {photosCount > 0 ? ` · добавлено ${photosCount}` : ''}
                    </Text>

                    <View style={styles.photoRow}>
                        <Pressable style={styles.photoBtn} onPress={addPhoto}>
                            <MaterialIcons name="add-a-photo" size={18} color="#164CD7" />
                            <Text style={styles.photoBtnText}>Добавить фото</Text>
                        </Pressable>
                        <Pressable style={styles.photoBtn} onPress={addPhoto}>
                            <MaterialIcons name="photo-library" size={18} color="#164CD7" />
                            <Text style={styles.photoBtnText}>Ещё фото</Text>
                        </Pressable>
                    </View>
                </View>
            </ScrollView>

            {/* Нижняя панель */}
            <View style={styles.bottomBar}>
                <Pressable style={styles.submitBtn} onPress={handleSubmit}>
                    <Text style={styles.submitBtnText}>Отправить</Text>
                </Pressable>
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

    // --- Заголовок ---
    titleBlock: { gap: 7 },
    title: { fontSize: 30, fontWeight: '700', color: '#142139', lineHeight: 39 },
    subtitle: { fontSize: 14, fontWeight: '400', color: '#52617A', lineHeight: 18 },

    // --- Оценка ---
    ratingCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 10,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#142139' },
    starsRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    starBox: {
        width: 40, height: 40,
        backgroundColor: '#F7F8FC',
        borderRadius: 10,
        alignItems: 'center', justifyContent: 'center',
    },
    starBoxActive: { backgroundColor: '#FFF3DF' },
    ratingLabel: { fontSize: 12, fontWeight: '600', color: '#52617A' },

    // --- Поля ---
    fieldBlock: { gap: 7 },
    fieldLabel: { fontSize: 15, fontWeight: '700', color: '#142139' },
    fieldHint: { fontSize: 12, fontWeight: '400', color: '#52617A' },
    textarea: {
        height: 126,
        backgroundColor: '#FFFFFF',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 12,
        fontSize: 13,
        color: '#142139',
        lineHeight: 17,
    },

    // --- Фото ---
    photoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    photoBtn: {
        flex: 1,
        height: 70,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        alignItems: 'center', justifyContent: 'center',
        gap: 5,
    },
    photoBtnText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },

    // --- Низ ---
    bottomBar: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#DFE5F0',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    submitBtn: {
        backgroundColor: '#164CD7',
        borderRadius: 13,
        height: 50,
        alignItems: 'center', justifyContent: 'center',
    },
    submitBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
    homeIndicatorContainer: { height: 21, alignItems: 'center', justifyContent: 'center' },
    homeIndicator: { width: 108, height: 4, backgroundColor: '#16223B', borderRadius: 8 },
});