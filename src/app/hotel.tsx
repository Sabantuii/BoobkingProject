import { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { RatingBadge } from '@/components/rating-badge';
import { RoomCard } from '@/components/room-card';
import { PhotoCarousel } from '@/components/photo-carousel';
import { fetchHotel, fetchHotelReviews, fetchRooms } from '@/services/api';
import type { HotelDetail, Review, RoomCategory } from '@/types/api';
import { resolveFileUrl } from '@/constants/api';
import { errorText, formatStay, guestsLabel, routeParam } from '@/lib/format';

export default function HotelScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ id?: string; dateIn?: string; dateOut?: string; guests?: string }>();
    const id = routeParam(params.id);
    const dateIn = routeParam(params.dateIn);
    const dateOut = routeParam(params.dateOut);
    const guests = Number(routeParam(params.guests)) || 1;

    const [hotel, setHotel] = useState<HotelDetail | null>(null);
    const [rooms, setRooms] = useState<RoomCategory[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!id) return;
        let active = true;
        Promise.all([fetchHotel(id), fetchRooms(id), fetchHotelReviews(id)])
            .then(([detail, roomList, reviewList]) => {
                if (!active) return;
                setHotel(detail);
                setRooms(roomList);
                setReviews(reviewList);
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
    }, [id]);

    const photos = hotel?.photos.length
        ? hotel.photos.map(photo => ({ uri: resolveFileUrl(photo.url) }))
        : [require('../../assets/images/hostel1.png')];
    const average = hotel?.reviewsAverage;

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Pressable style={styles.backBtn} onPress={() => router.back()}>
                        <MaterialIcons name="arrow-back" size={20} color="#142139" />
                    </Pressable>
                    <Text style={styles.headerTitle}>Об отеле</Text>
                </View>

                {loading && id ? <ActivityIndicator color="#164CD7" /> : null}
                {!id ? <Text style={styles.error}>Отель не выбран</Text> : null}
                {error ? <Text style={styles.error}>{error}</Text> : null}

                {hotel ? (
                    <>
                        <PhotoCarousel images={photos} />
                        <View style={styles.infoBlock}>
                            <View style={styles.titleRow}>
                                <Text style={styles.hotelName}>{hotel.name}</Text>
                                <RatingBadge value={hotel.rating} />
                            </View>
                            <View style={styles.addressRow}>
                                <MaterialIcons name="location-on" size={15} color="#65748D" />
                                <Text style={styles.address}>
                                    {hotel.city?.city ? `${hotel.city.city}, ` : ''}{hotel.address}
                                </Text>
                            </View>
                            <Text style={styles.description}>{hotel.description}</Text>
                            {hotel.features.length > 0 ? (
                                <Text style={styles.features}>
                                    {hotel.features.map(feature => feature.title).join(' · ')}
                                </Text>
                            ) : null}
                        </View>

                        <View style={styles.roomsBlock}>
                            <Text style={styles.sectionTitle}>Доступные номера</Text>
                            {rooms
                                .filter(room => room.capacity >= guests)
                                .map(room => (
                                    <RoomCard
                                        key={room.id}
                                        title={room.title}
                                        capacity={room.capacity}
                                        price={room.price}
                                        onSelect={() => router.push({
                                            pathname: '/make_booking',
                                            params: {
                                                hotelId: hotel.id,
                                                roomTypeId: room.id,
                                                hotelName: hotel.name,
                                                roomTitle: room.title,
                                                dateIn,
                                                dateOut,
                                                guests: String(guests),
                                            },
                                        })}
                                    />
                                ))}
                            {rooms.filter(room => room.capacity >= guests).length === 0 ? (
                                <Text style={styles.muted}>Нет категорий на {guestsLabel(guests)}</Text>
                            ) : null}
                        </View>

                        <View style={styles.reviewsCard}>
                            <View style={styles.reviewsHeader}>
                                <Text style={styles.reviewsTitle}>Отзывы гостей</Text>
                                {average != null ? <RatingBadge value={average} /> : null}
                            </View>
                            {reviews.length === 0 ? (
                                <Text style={styles.muted}>Отзывов пока нет</Text>
                            ) : reviews.map(review => (
                                <View key={review.id} style={styles.reviewItem}>
                                    <Text style={styles.quote}>
                                        {review.text ? `«${review.text}»` : 'Без комментария'}
                                    </Text>
                                    <Text style={styles.author}>
                                        {review.userName} · {review.rating} из 6
                                    </Text>
                                </View>
                            ))}
                            <Pressable
                                style={styles.allReviewsBtn}
                                onPress={() => router.push({
                                    pathname: '/new_review',
                                    params: { hotelId: hotel.id, hotelName: hotel.name },
                                })}
                            >
                                <Text style={styles.allReviewsText}>Написать отзыв</Text>
                            </Pressable>
                        </View>

                        {dateIn && dateOut ? (
                            <Text style={styles.stay}>{formatStay(dateIn, dateOut)} · {guestsLabel(guests)}</Text>
                        ) : null}
                    </>
                ) : null}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    scrollContent: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 32, gap: 13 },
    header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    backBtn: {
        width: 36, height: 36, backgroundColor: '#FFFFFF', borderRadius: 12,
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },
    error: { color: '#DC2626' },
    infoBlock: { gap: 7 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    hotelName: { flex: 1, fontSize: 23, fontWeight: '700', color: '#142139' },
    addressRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    address: { flex: 1, fontSize: 12, color: '#52617A' },
    description: { fontSize: 13, color: '#52617A', lineHeight: 17 },
    features: { fontSize: 12, color: '#142139', lineHeight: 18 },
    roomsBlock: { gap: 9 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#142139' },
    muted: { fontSize: 13, color: '#52617A' },
    reviewsCard: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 15, gap: 10,
    },
    reviewsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    reviewsTitle: { fontSize: 16, fontWeight: '700', color: '#142139' },
    reviewItem: { gap: 4 },
    quote: { fontSize: 13, color: '#142139', lineHeight: 18 },
    author: { fontSize: 12, color: '#52617A' },
    allReviewsBtn: {
        backgroundColor: '#EAF0FF', borderRadius: 13, height: 38,
        alignItems: 'center', justifyContent: 'center',
    },
    allReviewsText: { color: '#164CD7', fontSize: 12, fontWeight: '600' },
    stay: { fontSize: 13, color: '#52617A' },
});
