// src/app/index.tsx
import { useEffect } from 'react';
import { router } from 'expo-router';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';


export default function HomeScreen() {
    // Сразу переходим на экран регистрации при запуске
    useEffect(() => {
        router.replace('/registration');
    }, []);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#208AEF" />
            <Text>Загрузка...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});