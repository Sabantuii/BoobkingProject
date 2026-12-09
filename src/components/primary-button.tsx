// src/components/primary-button.tsx
import { Pressable, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

type IconName = ComponentProps<typeof MaterialIcons>['name'];

interface PrimaryButtonProps {
    title: string;
    onPress?: () => void;
    disabled?: boolean;
    icon?: IconName;
    style?: StyleProp<ViewStyle>;
}

export function PrimaryButton({
    title,
    onPress,
    disabled = false,
    icon,
    style,
}: PrimaryButtonProps) {
    return (
        <Pressable
            style={[
                styles.button,
                disabled && styles.buttonDisabled,
                style,
            ]}
            onPress={onPress}
            disabled={disabled}
        >
            {icon && (
                <MaterialIcons
                    name={icon}
                    size={18}
                    color="#FFFFFF"
                />
            )}

            <Text style={styles.text}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 50,
        backgroundColor: '#164CD7',
        borderRadius: 13,
        paddingHorizontal: 14,

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    buttonDisabled: {
        opacity: 0.6,
    },

    text: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '600',
    },
});