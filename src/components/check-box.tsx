// src/components/check-box.tsx
import { Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface CheckBoxProps {
    checked: boolean;
    onToggle: () => void;
}

export function CheckBox({ checked, onToggle }: CheckBoxProps) {
    return (
        <Pressable
            style={[styles.box, checked && styles.boxChecked]}
            onPress={onToggle}
            hitSlop={8} // увеличивает зону тапа, не меняя размер visually
        >
            {checked && <MaterialIcons name="check" size={14} color="#FFFFFF" />}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    box: {
        width: 20,
        height: 20,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#A6B3C9',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxChecked: {
        backgroundColor: '#164CD7',
        borderColor: '#164CD7',
    },
});