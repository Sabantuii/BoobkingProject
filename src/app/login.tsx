import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { login } from '@/services/api';
import { errorText } from '@/lib/format';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!email.trim() || !password) {
            setError('Введите email и пароль');
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            await login({ email: email.trim(), password });
            router.replace('/search_hostel');
        } catch (err) {
            setError(errorText(err));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <View style={styles.formContainer}>
                <Text style={styles.title}>Вход</Text>
                <Text style={styles.subtitle}>
                    Войдите в аккаунт, чтобы управлять бронированиями.
                </Text>

                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="user@example.com"
                    placeholderTextColor="#9CA3AF"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={[styles.label, styles.mt]}>Пароль</Text>
                <View style={styles.passwordContainer}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="Не менее 8 символов"
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="none"
                        secureTextEntry={!passwordVisible}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <Pressable
                        style={styles.eyeButton}
                        onPress={() => setPasswordVisible(value => !value)}
                    >
                        <MaterialIcons
                            name={passwordVisible ? 'visibility' : 'visibility-off'}
                            size={22}
                            color="#9CA3AF"
                        />
                    </Pressable>
                </View>

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <Pressable
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleLogin}
                    disabled={isLoading}
                >
                    <Text style={styles.buttonText}>{isLoading ? 'Входим...' : 'Войти'}</Text>
                </Pressable>

                <View style={styles.linkRow}>
                    <Text style={styles.linkText}>Нет аккаунта? </Text>
                    <Link href="/registration">
                        <Text style={styles.linkBold}>Создать аккаунт</Text>
                    </Link>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F5F5F7' },
    content: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 40 },
    formContainer: { width: '100%' },
    title: { fontSize: 30, fontWeight: '700', color: '#111827', marginBottom: 8 },
    subtitle: { fontSize: 15, color: '#6B7280', marginBottom: 24, lineHeight: 21 },
    label: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 8 },
    mt: { marginTop: 16 },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#111827',
        height: 56,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
    },
    passwordInput: { flex: 1, paddingLeft: 16, fontSize: 16, color: '#111827', height: 56 },
    eyeButton: { width: 48, height: 56, alignItems: 'center', justifyContent: 'center' },
    error: { color: '#DC2626', fontSize: 14, marginTop: 12 },
    button: {
        backgroundColor: '#208AEF',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 24,
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
    linkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    linkText: { fontSize: 15, color: '#6B7280' },
    linkBold: { fontSize: 15, color: '#208AEF', fontWeight: '700' },
});
