// src/components/rating-badge.tsx
import { View, Text, StyleSheet } from 'react-native';

type Props = { value: number };

export function RatingBadge({ value }: Props) {
    return (
        <View style={styles.badge}>
            <Text style={styles.text}>{value.toFixed(1).replace('.', ',')}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        backgroundColor: '#EAF0FF',
        borderRadius: 7,
        paddingHorizontal: 7,
        paddingVertical: 4,
    },
    text: {
        color: '#164CD7',
        fontSize: 12,
        fontWeight: '700',
    },
});