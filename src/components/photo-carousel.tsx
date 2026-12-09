// src/components/photo-carousel.tsx

import { useState, useRef } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Pressable, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const SLIDE_WIDTH = Dimensions.get('window').width - 40; // 390 - 2*20 отступов экрана

type Props = { images: any[] };

export function PhotoCarousel({ images }: Props) {
    const [page, setPage] = useState(0);
    const scrollRef = useRef<any>(null);

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const { contentOffset, layoutMeasurement } = e.nativeEvent;
        // Считаем текущую страницу на основе смещения и ширины слайда
        const currentPage = Math.round(contentOffset.x / layoutMeasurement.width);
        setPage(currentPage);
    };

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                snapToInterval={SLIDE_WIDTH} // Привязка к точной ширине слайда
                decelerationRate="fast"
            >
                {images.map((img, i) => (
                    <Image
                        key={i}
                        source={img}
                        style={[styles.image, { width: SLIDE_WIDTH }]}
                        resizeMode="cover"
                    />
                ))}
            </ScrollView>

            {/* Кнопка галереи справа сверху */}
            <Pressable style={styles.galleryBtn}>
                <MaterialIcons name="photo" size={19} color="#164CD7" />
            </Pressable>

            {/* Бейдж "2 / 3" слева снизу */}
            <View style={styles.counter}>
                <MaterialIcons name="photo" size={13} color="#FFFFFF" />
                <Text style={styles.counterText}>{page + 1} / {images.length}</Text>
            </View>

            {/* Точки-пагинация по центру снизу */}
            <View style={styles.dots}>
                {images.map((_, i) => (
                    <View key={i} style={[styles.dot, i === page && styles.dotActive]} />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 208,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#101E3A',
    },
    image: {
        height: 208,
        // Ширина задается инлайн через SLIDE_WIDTH для корректного pagingEnabled
    },
    galleryBtn: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 40,
        height: 40,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    counter: {
        position: 'absolute',
        left: 12,
        bottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'rgba(16, 30, 58, 0.8)',
        borderRadius: 8,
        paddingHorizontal: 9,
        paddingVertical: 5,
        zIndex: 10,
    },
    counterText: { color: '#FFFFFF', fontSize: 11, fontWeight: '600' },
    dots: {
        position: 'absolute',
        bottom: 17,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(16, 30, 58, 0.8)',
        borderRadius: 10,
        paddingHorizontal: 7,
        paddingVertical: 5,
        zIndex: 10,
    },
    dot: { width: 5, height: 5, borderRadius: 4, backgroundColor: '#A5B3CB' },
    dotActive: { width: 12, backgroundColor: '#FFFFFF' },
});