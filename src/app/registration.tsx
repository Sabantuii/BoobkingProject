import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Image, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useRegistration } from '@/hooks/use-registration';

export default function RegistrationScreen() {
    const {
        form, errors, isLoading, submitError,
        setEmail, setPassword, setName, setPhoneNumber,
        handleSubmit,
    } = useRegistration();

    const [passwordVisible, setPasswordVisible] = useState(false);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <Image source={require('../../assets/images/logo_boobking.png')} style={styles.logo} />
                <Text style={styles.appName}>Место</Text>
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.title}>Регистрация</Text>
                <Text style={styles.subtitle}>
                    Создайте аккаунт, чтобы сохранять отели и управлять бронированиями.
                </Text>

                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="user@example.com"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={setEmail}
                />
                {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

                <Text style={[styles.label, styles.mt]}>Пароль</Text>
                <View style={styles.passwordContainer}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="Не менее 8 символов"
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="none"
                        secureTextEntry={!passwordVisible}
                        value={form.password}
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
                {errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}

                <Text style={[styles.label, styles.mt]}>ФИО</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Введите фамилию, имя и отчество"
                    placeholderTextColor="#9CA3AF"
                    value={form.name}
                    onChangeText={setName}
                />
                {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

                <Text style={[styles.label, styles.mt]}>Телефон</Text>
                <TextInput
                    style={styles.input}
                    placeholder="+79001234567, необязательно"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="phone-pad"
                    value={form.phoneNumber}
                    onChangeText={setPhoneNumber}
                />
                {errors.phoneNumber ? <Text style={styles.error}>{errors.phoneNumber}</Text> : null}

                {submitError ? <Text style={styles.error}>{submitError}</Text> : null}

                <Pressable
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    <Text style={styles.buttonText}>
                        {isLoading ? 'Создаём аккаунт...' : 'Зарегистрироваться'}
                    </Text>
                </Pressable>

                <View style={styles.loginRow}>
                    <Text style={styles.linkText}>Уже есть аккаунт? </Text>
                    <Link href="/login">
                        <Text style={styles.linkBold}>Войти</Text>
                    </Link>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F5F5F7' },
    content: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 40 },
    header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
    logo: { width: 48, height: 48, borderRadius: 14 },
    appName: { fontSize: 24, fontWeight: '700', color: '#111827' },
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
    error: { color: '#DC2626', fontSize: 13, marginTop: 6 },
    button: {
        backgroundColor: '#208AEF',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 24,
    },
    buttonDisabled: { opacity: 0.6 },
    buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
    loginRow: { alignItems: 'center', marginTop: 20, flexDirection: 'row', justifyContent: 'center' },
    linkText: { fontSize: 15, color: '#6B7280' },
    linkBold: { fontSize: 15, color: '#208AEF', fontWeight: '700' },
});
