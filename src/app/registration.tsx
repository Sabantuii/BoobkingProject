// src/app/registration.tsx
import { useState } from 'react';
import {View, Text, TextInput, Pressable, ScrollView, Image, StyleSheet} from 'react-native';
import { Link } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useRegistration } from '@/hooks/use-registration';

export default function RegistrationScreen() {
    const {
        form, isLoading,
        setLogin, setEmail, setPassword, setFio,
        handleSubmit,
    } = useRegistration();

    const [passwordVisible, setPasswordVisible] = useState(false);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>

            {/* Шапка: лого + название */}
            <View style={styles.header}>
                <Image source={require('../../assets/images/logo_boobking.png')} style={styles.logo} />
                <Text style={styles.appName}>Место</Text>
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.title}>Регистрация</Text>
                <Text style={styles.subtitle}>
                    Создайте аккаунт, чтобы сохранять отели и управлять бронированиями.
                </Text>

                {/* Логин */}
                <Text style={styles.label}>Логин</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Придумайте логин"
                    placeholderTextColor="#9CA3AF"
                    autoCapitalize="none"
                    value={form.login}
                    onChangeText={setLogin}
                />

                {/* Email/Телефон */}
                <Text style={[styles.label, styles.mt]}>Email/Телефон</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Введите email или телефон"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={setEmail}
                />

                {/* Пароль (подписи раньше не было — добавлена под макет) */}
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
                        onPress={() => setPasswordVisible(v => !v)}
                    >
                        <MaterialIcons
                            name={passwordVisible ? 'visibility' : 'visibility-off'}
                            size={22}
                            color="#9CA3AF"
                        />
                    </Pressable>
                </View>

                {/* ФИО */}
                <Text style={[styles.label, styles.mt]}>ФИО</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Введите фамилию, имя и отчество"
                    placeholderTextColor="#9CA3AF"
                    value={form.fio}
                    onChangeText={setFio}
                />

                {/* Кнопка */}
                <Pressable
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    <Text style={styles.buttonText}>Зарегистрироваться</Text>
                </Pressable>

                {/* Ссылка на вход */}
                <View style={styles.loginRow}>
                    <Text style={styles.linkText}>
                        Уже есть аккаунт?{' '}
                        <Link href="/login">
                            <Text style={styles.linkBold}>Войти</Text>
                        </Link>
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: '#F5F5F7'},
    content: {paddingHorizontal: 24, paddingTop: 48, paddingBottom: 40},

    header: {flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20},
    logo: {width: 48, height: 48, borderRadius: 14},
    appName: {fontSize: 24, fontWeight: '700', color: '#111827'},

    formContainer: {width: '100%'},
    title: {fontSize: 30, fontWeight: '700', color: '#111827', marginBottom: 8},
    subtitle: {fontSize: 15, color: '#6B7280', marginBottom: 24, lineHeight: 21},

    label: {fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 8},
    mt: {marginTop: 16},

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
    passwordInput: {flex: 1, paddingLeft: 16, fontSize: 16, color: '#111827', height: 56},
    eyeButton: {width: 48, height: 56, alignItems: 'center', justifyContent: 'center'},

    preferencesBox: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 16,
        padding: 20,
        marginTop: 24,
    },
    preferencesTitle: {fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 12},
    preferencesSubtitle: {fontSize: 14, color: '#6B7280', marginBottom: 8},

    toggleRow: {flexDirection: 'row', gap: 12, marginBottom: 16},
    toggleButton: {
        paddingHorizontal: 16, paddingVertical: 10,
        borderRadius: 10, backgroundColor: '#FFFFFF',
        borderWidth: 1, borderColor: '#E5E7EB',
    },
    toggleActive: {backgroundColor: '#EFF6FF', borderColor: '#208AEF'},
    toggleText: {fontSize: 14, fontWeight: '600', color: '#374151'},
    toggleActiveText: {color: '#208AEF'},

    checkboxRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    checkboxItem: {flexDirection: 'row', alignItems: 'center', gap: 8},
    checkbox: {
        width: 22, height: 22, borderRadius: 6,
        borderWidth: 2, borderColor: '#9CA3AF',
        alignItems: 'center', justifyContent: 'center',
    },
    // залитый синий квадрат, как в макете
    checkboxActive: {backgroundColor: '#208AEF', borderColor: '#208AEF'},
    checkIconText: {color: '#FFFFFF', fontSize: 14, fontWeight: '700', lineHeight: 16},
    checkboxLabel: {fontSize: 15, color: '#111827'},

    button: {
        backgroundColor: '#208AEF', borderRadius: 12,
        paddingVertical: 16, alignItems: 'center', marginTop: 24,
    },
    buttonDisabled: {opacity: 0.6},
    buttonText: {color: '#FFFFFF', fontSize: 16, fontWeight: '600'},

    loginRow: {alignItems: 'center', marginTop: 20},
    linkText: {fontSize: 15, color: '#6B7280'},
    linkBold: {fontSize: 15, color: '#208AEF', fontWeight: '700'},

});