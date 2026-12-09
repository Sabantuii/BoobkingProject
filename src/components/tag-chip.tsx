// src/components/tag-chip.tsx
import { View, Text, StyleSheet } from 'react-native';

type Props = { label: string };

export function TagChip({ label }: Props) {
    return (
        <View style={styles.chip}>
            <Text style={styles.text}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    chip: {
        backgroundColor: '#FFFFFF',
        borderRadius: 9,
        borderWidth: 1,
        borderColor: '#DFE5F0',
        paddingHorizontal: 10,
        paddingVertical: 7,
    },
    text: {
        color: '#52617A',
        fontSize: 12,
        fontWeight: '600',
    },
});