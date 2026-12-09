// src/components/room-card.tsx
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

type Props = {
    image: any;
    title: string;
    description: string;
    price: number;
    onSelect?: () => void;
};

function formatPrice(n: number): string {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

export function RoomCard({ image, title, description, price, onSelect }: Props) {
    return (
        <View style={styles.card}>
            {/* Верх: фото + название/описание */}
            <View style={styles.topRow}>
                <Image source={image} style={styles.photo} />
                <View style={styles.texts}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.desc}>{description}</Text>
                </View>
            </View>

            {/* Низ: цена + кнопка */}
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
        padding: 15,
        gap: 8,
    },
    topRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
    photo: { width: 87, height: 66, borderRadius: 9 },
    texts: { flex: 1, gap: 4 },
    title: { fontSize: 14, fontWeight: '700', color: '#142139' },
    desc: { fontSize: 11, fontWeight: '400', color: '#52617A' },

    bottomRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    priceRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4 },
    price: { fontSize: 15, fontWeight: '700', color: '#142139' },
    perNight: { fontSize: 11, fontWeight: '400', color: '#52617A' },

    selectBtn: {
        backgroundColor: '#EAF0FF',
        borderRadius: 13,
        paddingHorizontal: 14,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectBtnText: { color: '#164CD7', fontSize: 12, fontWeight: '600' },
});