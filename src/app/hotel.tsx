// src/app/hotel.tsx
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { RatingBadge } from '@/components/rating-badge';
import { RoomCard } from '@/components/room-card';
import { PhotoCarousel } from '@/components/photo-carousel';
import { PrimaryButton } from "@/components/primary-button";
import {push} from "expo-router/build/global-state/router";

const PHOTOS = [
    require('../../assets/images/hostel1.png'),
    require('../../assets/images/hostel2.png'),
    require('../../assets/images/hostel1.png'), // 3-е фото, как просил
];

const ROOMS = [
    {
        id: 1,
        title: 'Стандарт',
        description: '2 гостя · 20 м² · двуспальная кровать',
        price: 6400,
        image: require('../../assets/images/hostel1.png'),
    },
    {
        id: 2,
        title: 'Делюкс с видом',
        description: '2 гостя · 28 м² · вид на набережную',
        price: 8200,
        image: require('../../assets/images/hostel2.png'),
    },
];



export default function HotelScreen() {
    const router = useRouter();

    return (
        <View style={styles.screen}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Шапка: стрелка назад + заголовок */}
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Об отеле</Text>
                </View>

                {/* Карусель фото */}
                <PhotoCarousel images={PHOTOS} />

                {/* Информация об отеле */}
                <View style={styles.infoBlock}>
                    <View style={styles.titleRow}>
                        <Text style={styles.hotelName}>Отель «Тихая Нева»</Text>
                        <RatingBadge value={9.2} />
                    </View>

                    <View style={styles.addressRow}>
                        <MaterialIcons name="location-on" size={15} color="#65748D" />
                        <Text style={styles.address}>Санкт-Петербург, наб. реки Фонтанки, 24</Text>
                    </View>

                    <Text style={styles.description}>
                        Тихий бутик-отель на набережной, в десяти минутах пешком от Невского проспекта.
                    </Text>

                </View>

                {/* Доступные номера */}
                <View style={styles.roomsBlock}>
                    <Text style={styles.sectionTitle}>Доступные номера</Text>
                    {ROOMS.map(room => (
                        <RoomCard
                            key={room.id}
                            image={room.image}
                            title={room.title}
                            description={room.description}
                            price={room.price}
                            onSelect={() => router.push('/booking')} // позже сделаем экран брони
                        />
                    ))}
                </View>

                {/* Отзывы */}
                <View style={styles.reviewsCard}>
                    <View style={styles.reviewsHeader}>
                        <Text style={styles.reviewsTitle}>Отзывы гостей</Text>
                        <RatingBadge value={9.2} />
                    </View>
                    <Text style={styles.quote}>
                        «Номер тихий и уютный, а до центра легко дойти пешком.»
                    </Text>
                    <Text style={styles.author}>Мария · май 2026</Text>
                    <Pressable style={styles.allReviewsBtn}>
                        <Text style={styles.allReviewsText}>Смотреть все отзывы</Text>
                    </Pressable>
                    <PrimaryButton
                        title={"Оставить отзыв"}
                        onPress={() => router.push('/new_review')}/>
                </View>

                <PrimaryButton
                    title={"Забронировать"}
                    onPress={() => router.push("/make_booking")}
                />
            </ScrollView>

            {/* Home indicator */}
            <View style={styles.homeIndicatorContainer}>
                <View style={styles.homeIndicator} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    scrollView: { flex: 1 },
    scrollContent: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20, gap: 13 },

    // --- Шапка ---
    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 36, height: 36,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },

    // --- Инфо ---
    infoBlock: { gap: 7 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    hotelName: { flex: 1, fontSize: 23, fontWeight: '700', color: '#142139' },
    addressRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    address: { flex: 1, fontSize: 12, fontWeight: '400', color: '#52617A' },
    description: { fontSize: 13, fontWeight: '400', color: '#52617A', lineHeight: 17 },
    chipsRow: { flexDirection: 'row', gap: 7 },

    // --- Номера ---
    roomsBlock: { gap: 9 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },

    // --- Отзывы ---
    reviewsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 7,
    },
    reviewsHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    reviewsTitle: { flex: 1, fontSize: 17, fontWeight: '700', color: '#142139' },
    quote: { fontSize: 13, fontWeight: '400', color: '#52617A', lineHeight: 17 },
    author: { fontSize: 11, fontWeight: '500', color: '#65748D' },
    allReviewsBtn: {
        backgroundColor: '#EAF0FF',
        borderRadius: 13,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    allReviewsText: { color: '#164CD7', fontSize: 12, fontWeight: '600' },

    // --- Home indicator ---
    homeIndicatorContainer: { height: 21, alignItems: 'center', justifyContent: 'center' },
    homeIndicator: { width: 108, height: 4, backgroundColor: '#16223B', borderRadius: 8 },
});