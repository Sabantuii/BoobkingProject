import { useEffect } from 'react';
import { router } from 'expo-router';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { hasSession } from '@/services/session';

export default function HomeScreen() {
    useEffect(() => {
        hasSession()
            .then(signedIn => {
                router.replace(signedIn ? '/search_hostel' : '/registration');
            })
            .catch(() => {
                router.replace('/registration');
            });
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
