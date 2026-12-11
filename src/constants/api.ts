import { Platform } from 'react-native';

// Эмулятор Android видит компьютер как 10.0.2.2.
// На телефоне в той же сети подставьте IP компьютера.
export const API_BASE_URL =
    Platform.OS === 'android' ? 'http://10.0.2.2:1234' : 'http://95.31.156.238:1234';

/** Картинки PocketBase приходят с 127.0.0.1 — с эмулятора это не хост. */
export function resolveFileUrl(url: string): string {
    if (Platform.OS !== 'android') return url;
    return url
        .replace('://127.0.0.1', '://95.31.156.238')
        .replace('://localhost', '://95.31.156.238');
}
