// src/components/review-card.tsx
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
    hotel: string;
    rating: number;
    text: string;
    date: string;
};

export function ReviewCard({ hotel, rating, text, date }: Props) {
    return (
        <View style={styles.card}>
            {/* Верх: отель + оценка */}
            <View style={styles.header}>
                <Text style={styles.hotel} numberOfLines={1}>{hotel}</Text>
                <View style={styles.ratingBadge}>
                    <MaterialIcons name="star" size={13} color="#AD6500" />
                    <Text style={styles.ratingText}>{rating},0</Text>
                </View>
            </View>

            <Text style={styles.text}>{text}</Text>
            <Text style={styles.date}>{date}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 15,
        gap: 7,
    },
    header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    hotel: { flex: 1, fontSize: 16, fontWeight: '700', color: '#142139' },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        backgroundColor: '#FFF3DF',
        borderRadius: 7,
        paddingHorizontal: 7,
        paddingVertical: 4,
    },
    ratingText: { fontSize: 12, fontWeight: '700', color: '#AD6500' },
    text: { fontSize: 13, fontWeight: '400', color: '#52617A', lineHeight: 17 },
    date: { fontSize: 11, fontWeight: '500', color: '#65748D' },
});