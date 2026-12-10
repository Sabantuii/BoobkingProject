import { useCallback, useState } from 'react';
import {
    View, Text, Pressable, ScrollView, StyleSheet, Image, TextInput, ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { BottomNav } from '@/components/bottom-nav';
import { fetchProfile, updateProfile } from '@/services/api';
import { clearSession } from '@/services/session';
import type { UserProfile } from '@/types/api';
import { resolveFileUrl } from '@/constants/api';
import { errorText } from '@/lib/format';

export default function ProfileScreen() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const profile = await fetchProfile();
            setUser(profile);
            setName(profile.name);
            setPhone(profile.phoneNumber ?? '');
        } catch (err) {
            setError(errorText(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        void load();
    }, [load]));

    const save = async () => {
        if (!name.trim()) {
            setError('Введите имя');
            return;
        }
        setSaving(true);
        setError('');
        try {
            const updated = await updateProfile({
                name: name.trim(),
                phoneNumber: phone.trim(),
            });
            setUser(updated);
            setEditing(false);
        } catch (err) {
            setError(errorText(err));
        } finally {
            setSaving(false);
        }
    };

    const logout = async () => {
        await clearSession();
        router.replace('/login');
    };

    const avatar = user?.avatarURL
        ? { uri: resolveFileUrl(user.avatarURL) }
        : require('../../assets/images/logo_boobking.png');

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>Профиль</Text>
                </View>

                {loading ? <ActivityIndicator color="#164CD7" /> : null}
                {error ? <Text style={styles.error}>{error}</Text> : null}

                {user ? (
                    <View style={styles.userCard}>
                        <View style={styles.userInfoRow}>
                            <Image source={avatar} style={styles.avatar} />
                            <View style={styles.userTexts}>
                                {editing ? (
                                    <>
                                        <TextInput style={styles.input} value={name} onChangeText={setName} />
                                        <TextInput
                                            style={styles.input}
                                            value={phone}
                                            onChangeText={setPhone}
                                            placeholder="Телефон"
                                            keyboardType="phone-pad"
                                        />
                                    </>
                                ) : (
                                    <>
                                        <Text style={styles.userName}>{user.name}</Text>
                                        <Text style={styles.userEmail}>{user.email}</Text>
                                        {user.phoneNumber ? (
                                            <Text style={styles.userEmail}>{user.phoneNumber}</Text>
                                        ) : null}
                                    </>
                                )}
                            </View>
                        </View>
                        <Pressable
                            style={styles.editButton}
                            onPress={editing ? save : () => setEditing(true)}
                            disabled={saving}
                        >
                            <Text style={styles.editButtonText}>
                                {saving ? 'Сохраняем...' : editing ? 'Сохранить' : 'Редактировать профиль'}
                            </Text>
                        </Pressable>
                    </View>
                ) : null}

                <Pressable style={styles.logoutButton} onPress={logout}>
                    <MaterialIcons name="logout" size={18} color="#164CD7" />
                    <Text style={styles.logoutText}>Выйти</Text>
                </Pressable>
            </ScrollView>
            <BottomNav />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F7F8FB' },
    content: { paddingHorizontal: 20, paddingTop: 52, paddingBottom: 20, gap: 13 },
    header: { marginBottom: 4 },
    title: { fontSize: 18, fontWeight: '700', color: '#142139' },
    error: { color: '#DC2626' },
    userCard: {
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1,
        borderColor: '#DFE5F0', padding: 15, gap: 13,
    },
    userInfoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    avatar: { width: 57, height: 57, borderRadius: 29 },
    userTexts: { flex: 1, gap: 6 },
    userName: { fontSize: 18, fontWeight: '700', color: '#142139' },
    userEmail: { fontSize: 13, color: '#52617A' },
    input: {
        backgroundColor: '#F7F8FC', borderRadius: 10, paddingHorizontal: 10, height: 40, color: '#142139',
    },
    editButton: {
        backgroundColor: '#EAF0FF', borderRadius: 13, height: 38,
        alignItems: 'center', justifyContent: 'center',
    },
    editButtonText: { color: '#164CD7', fontSize: 12, fontWeight: '600' },
    logoutButton: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: '#DFE5F0', height: 48,
    },
    logoutText: { color: '#164CD7', fontSize: 15, fontWeight: '600' },
});
