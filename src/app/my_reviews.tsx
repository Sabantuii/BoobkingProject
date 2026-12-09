// src/app/my_reviews.tsx
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ReviewCard } from '@/components/review-card';

const REVIEWS = [
    {
        id: 1,
        hotel: 'Отель «Тихая Нева»',
        rating: 5,
        text: '«Номер тихий и уютный, а до центра легко дойти пешком.»',
        date: 'май 2026',
    },
    {
        id: 2,
        hotel: 'Отель «Северный свет»',
        rating: 4,
        text: '«Хороший завтрак и вежливый персонал. Немного шумно со стороны улицы.»',
        date: 'март 2026',
    },
];

export default function MyReviewsScreen() {
    const router = useRouter();

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Шапка: назад + заголовок */}
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Мои отзывы</Text>
                </View>

                {/* Заголовок блока */}
                <View style={styles.titleBlock}>
                    <Text style={styles.title}>Ваши впечатления</Text>
                    <Text style={styles.subtitle}>
                        {REVIEWS.length} отзыва · помогают другим гостям выбрать отель
                    </Text>
                </View>

                {/* Список отзывов */}
                <View style={styles.list}>
                    {REVIEWS.map(review => (
                        <ReviewCard
                            key={review.id}
                            hotel={review.hotel}
                            rating={review.rating}
                            text={review.text}
                            date={review.date}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Нижняя панель с кнопкой */}
            <View style={styles.bottomBar}>
                <Pressable
                    style={styles.primaryBtn}
                    onPress={() => router.push('/new_review')}
                >
                    <Text style={styles.primaryBtnText}>Написать отзыв</Text>
                </Pressable>
                <View style={styles.homeIndicatorContainer}>
                    <View style={styles.homeIndicator} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    content: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20, gap: 13 },

    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 36, height: 36,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },

    titleBlock: { gap: 7 },
    title: { fontSize: 30, fontWeight: '700', color: '#142139' },
    subtitle: { fontSize: 14, fontWeight: '400', color: '#52617A', lineHeight: 18 },

    list: { gap: 13 },

    bottomBar: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#DFE5F0',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    primaryBtn: {
        backgroundColor: '#164CD7',
        borderRadius: 13,
        height: 50,
        alignItems: 'center', justifyContent: 'center',
    },
    primaryBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
    homeIndicatorContainer: { height: 21, alignItems: 'center', justifyContent: 'center' },
    homeIndicator: { width: 108, height: 4, backgroundColor: '#16223B', borderRadius: 8 },
});