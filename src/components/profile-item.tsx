import {Pressable, StyleSheet, Text, View} from "react-native";
import {MaterialIcons} from "@expo/vector-icons";
import {ComponentProps} from "react";

// Тип "имя иконки из MaterialIcons" — выносим вместе с компонентом
type IconName = ComponentProps<typeof MaterialIcons>['name'];

interface ProfileItemProps {
    icon: IconName;
    label: string;
    onPress?: () => void;
}
{/*Карточка меню в профиле*/}
export function ProfileItem({ icon, label, onPress }: ProfileItemProps) {

    return (
        <Pressable style={styles.item} onPress={onPress}>
            <View style={styles.iconBox}>
                <MaterialIcons name={icon} size={20} color="#164CD7" />
            </View>
            <Text style={styles.label}>{label}</Text>
            <MaterialIcons name="chevron-right" size={20} color="#9CA3AF" />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        gap: 10,
    },
    iconBox: {
        width: 34,
        height: 34,
        backgroundColor: '#EAF0FF',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        flex: 1,
        fontSize: 13,
        fontWeight: '600',
        color: '#142139',
    },
});