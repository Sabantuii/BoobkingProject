import { ScrollView, StyleSheet, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useRegistration } from '@/hooks/use-registration';

export default function RegistrationScreen() {
    const {
        form,
        setLogin,
        setEmail,
        setPassword,
        setFio,
        setHousingType,
        setWifi,
        setParking,
        errors,
        isLoading,
        handleSubmit,
    } = useRegistration();

    return (
        <ThemedView style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Заголовок */}
                    <ThemedView style={styles.header}>
                        <ThemedText type="title" style={styles.title}>
                            Регистрация
                        </ThemedText>
                        <ThemedText type="small" style={styles.subtitle} themeColor="textSecondary">
                            Создайте аккаунт, чтобы сохранять отели и управлять бронированиями.
                        </ThemedText>
                    </ThemedView>

                    {/* Форма */}
                    <ThemedView style={styles.formContainer}>
                        <ThemedText type="small" style={styles.label}>Логин</ThemedText>
                        <TextInput
                            style={styles.input}
                            placeholder="Придумайте логин"
                            placeholderTextColor="#999"
                            value={form.login}
                            onChangeText={setLogin}
                        />

                        <ThemedText type="small" style={[styles.label, styles.mt]}>
                            Email/Телефон
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            placeholder="Введите email или телефон"
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            value={form.email}
                            onChangeText={setEmail}
                        />

                        <ThemedText type="small" style={[styles.label, styles.mt]}>
                            Пароль
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            placeholder="Не менее 8 символов"
                            placeholderTextColor="#999"
                            secureTextEntry
                            value={form.password}
                            onChangeText={setPassword}
                        />

                        <ThemedText type="small" style={[styles.label, styles.mt]}>
                            ФИО
                        </ThemedText>
                        <TextInput
                            style={styles.input}
                            placeholder="Введите фамилию, имя и отчество"
                            placeholderTextColor="#999"
                            value={form.fio}
                            onChangeText={setFio}
                        />

                        {/* Блок Предпочтения */}
                        <ThemedView style={styles.preferencesBox}>
                            <ThemedText type="small" style={styles.preferencesTitle}>
                                Предпочтения
                            </ThemedText>
                            <ThemedText type="small" themeColor="textSecondary">
                                Тип жилья
                            </ThemedText>
                            <ThemedView style={styles.toggleRow}>
                                <Pressable
                                    style={[
                                        styles.toggleButton,
                                        form.housingType === 'hotel' && styles.toggleActive,
                                    ]}
                                    onPress={() => setHousingType('hotel')}
                                >
                                    <ThemedText type="small" style={styles.toggleText}>
                                        Отель
                                    </ThemedText>
                                </Pressable>
                                <Pressable
                                    style={[
                                        styles.toggleButton,
                                        form.housingType === 'apartments' && styles.toggleActive,
                                    ]}
                                    onPress={() => setHousingType('apartments')}
                                >
                                    <ThemedText type="small" style={styles.toggleText}>
                                        Апартаменты
                                    </ThemedText>
                                </Pressable>
                            </ThemedView>

                            <ThemedView style={styles.checkboxRow}>
                                <Pressable style={styles.checkbox} onPress={() => setWifi(!form.wifi)}>
                                    {form.wifi && <ThemedView style={styles.checkIcon} />}
                                </Pressable>
                                <ThemedText type="small" style={styles.checkboxLabel}>
                                    Wi-Fi
                                </ThemedText>
                                <Pressable
                                    style={styles.checkbox}
                                    onPress={() => setParking(!form.parking)}
                                >
                                    {form.parking && <ThemedView style={styles.checkIcon} />}
                                </Pressable>
                                <ThemedText type="small" style={styles.checkboxLabel}>
                                    Парковка
                                </ThemedText>
                            </ThemedView>
                        </ThemedView>

                        {/* Кнопка */}
                        <Pressable
                            style={[styles.button, isLoading && styles.buttonDisabled]}
                            onPress={handleSubmit}
                            disabled={isLoading}
                        >
                            <ThemedText type="title" style={styles.buttonText}>
                                Зарегистрироваться
                            </ThemedText>
                        </Pressable>

                        {/* Ссылка на вход */}
                        <ThemedView style={styles.loginRow}>
                            <ThemedText type="small" themeColor="textSecondary">
                                Уже есть аккаунт?{' '}
                                <Link href={'/login' as any}>
                                    <ThemedText type="small" themeColor="text" style={styles.linkText}>
                                        Войти
                                    </ThemedText>
                                </Link>
                            </ThemedText>
                        </ThemedView>
                    </ThemedView>
                </ScrollView>
            </SafeAreaView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: Spacing.four,
        paddingTop: Spacing.two,
        paddingBottom: Spacing.six,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: Spacing.two,
    },
    subtitle: {
        textAlign: 'center',
        maxWidth: 300,
    },
    formContainer: {
        paddingHorizontal: Spacing.four,
        gap: Spacing.three,
    },
    label: {
        marginBottom: Spacing.half,
    },
    mt: {
        marginTop: Spacing.two,
    },
    input: {
        backgroundColor: '#F0F0F3',
        paddingHorizontal: Spacing.three,
        paddingVertical: Spacing.three,
        borderRadius: Spacing.two,
        fontSize: 16,
        height: 56,
        color: '#000',
    },
    preferencesBox: {
        backgroundColor: '#F0F0F3',
        borderRadius: Spacing.three,
        padding: Spacing.four,
        marginTop: Spacing.two,
        gap: Spacing.three,
    },
    preferencesTitle: {
        fontWeight: 'bold',
    },
    toggleRow: {
        flexDirection: 'row',
        gap: Spacing.two,
    },
    toggleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.three,
        paddingVertical: Spacing.one,
        borderRadius: Spacing.two,
        backgroundColor: '#ffffff',
    },
    toggleActive: {
        backgroundColor: '#208AEF',
    },
    toggleText: {
        marginLeft: Spacing.one,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.three,
        flexWrap: 'wrap',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxLabel: {
        marginLeft: Spacing.one,
        marginRight: Spacing.four,
    },
    checkIcon: {
        width: 10,
        height: 10,
        backgroundColor: '#208AEF',
        borderRadius: 2,
    },
    button: {
        backgroundColor: '#208AEF',
        borderRadius: Spacing.three,
        paddingVertical: Spacing.three,
        alignItems: 'center',
        marginTop: Spacing.four,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    loginRow: {
        alignItems: 'center',
        marginTop: Spacing.three,
        gap: Spacing.one,
    },
    linkText: {
        fontWeight: '600',
    },
});