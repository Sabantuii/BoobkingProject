import {
    deleteAsync,
    documentDirectory,
    getInfoAsync,
    readAsStringAsync,
    writeAsStringAsync,
} from 'expo-file-system/legacy';
import type { AuthTokens } from '@/types/api';

type Session = AuthTokens;

const fileUri = `${documentDirectory ?? ''}session.json`;

let cache: Session | null | undefined;

async function readSession(): Promise<Session | null> {
    if (cache !== undefined) return cache;
    if (!documentDirectory) {
        cache = null;
        return null;
    }
    const info = await getInfoAsync(fileUri);
    if (!info.exists) {
        cache = null;
        return null;
    }
    cache = JSON.parse(await readAsStringAsync(fileUri)) as Session;
    return cache;
}

async function writeSession(session: Session | null): Promise<void> {
    cache = session;
    if (!documentDirectory) return;
    if (!session) {
        const info = await getInfoAsync(fileUri);
        if (info.exists) await deleteAsync(fileUri);
        return;
    }
    await writeAsStringAsync(fileUri, JSON.stringify(session));
}

export async function saveSession(tokens: AuthTokens): Promise<void> {
    await writeSession(tokens);
}

export async function getAccessToken(): Promise<string | null> {
    return (await readSession())?.ACCESS_TOKEN ?? null;
}

export async function getRefreshToken(): Promise<string | null> {
    return (await readSession())?.REFRESH_TOKEN ?? null;
}

export async function getUserId(): Promise<string | null> {
    return (await readSession())?.userId ?? null;
}

export async function setAccessToken(token: string): Promise<void> {
    const current = await readSession();
    if (!current) return;
    await writeSession({ ...current, ACCESS_TOKEN: token });
}

export async function hasSession(): Promise<boolean> {
    return !!(await getAccessToken());
}

export async function clearSession(): Promise<void> {
    await writeSession(null);
}
