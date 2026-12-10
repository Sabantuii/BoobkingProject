import { View, Text, Pressable, StyleSheet } from 'react-native';
import { formatPrice, guestsLabel } from '@/lib/format';

type Props = {
    title: string;
    capacity: number;
    price: number;
    onSelect?: () => void;
};

export function RoomCard({ title, capacity, price, onSelect }: Props) {
    return (
        <View style={styles.card}>
            <View style={styles.texts}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.desc}>{guestsLabel(capacity)}</Text>
            </View>
            <View style={styles.bottomRow}>
                <View style={styles.priceRow}>
                    <Text style={styles.price}>{formatPrice(price)}</Text>
                    <Text style={styles.perNight}>/ ночь</Text>
                </View>
                <Pressable style={styles.selectBtn} onPress={onSelect}>
                    <Text style={styles.selectBtnText}>Выбрать</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        padding: 13,
        gap: 10,
    },
    texts: { gap: 3 },
    title: { fontSize: 16, fontWeight: '700', color: '#142139' },
    desc: { fontSize: 12, color: '#52617A' },
    bottomRow: { flexDirection: 'row', alignItems: 'center' },
    priceRow: { flex: 1, flexDirection: 'row', alignItems: 'baseline', gap: 4 },
    price: { fontSize: 17, fontWeight: '700', color: '#142139' },
    perNight: { fontSize: 11, color: '#52617A' },
    selectBtn: {
        backgroundColor: '#EAF0FF',
        borderRadius: 13,
        paddingHorizontal: 14,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectBtnText: { fontSize: 12, fontWeight: '600', color: '#164CD7' },
});
