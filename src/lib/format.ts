export function formatPrice(n: number): string {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

export function formatRating(n: number): string {
    return n.toFixed(1).replace('.', ',');
}

export function isoDate(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: Date, days: number): Date {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
}

export function isIsoDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00`);
    return !Number.isNaN(parsed.getTime()) && isoDate(parsed) === value;
}

export function parseApiDate(value: string): Date {
    const normalized = value.includes('T') ? value : value.replace(' ', 'T');
    return new Date(normalized);
}

export function formatStay(dateIn: string, dateOut: string): string {
    const start = parseApiDate(dateIn.slice(0, 10));
    const end = parseApiDate(dateOut.slice(0, 10));
    const fmt = (date: Date) =>
        date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        return `${dateIn.slice(0, 10)} — ${dateOut.slice(0, 10)}`;
    }
    return `${fmt(start)} — ${fmt(end)}`;
}

export function guestsLabel(count: number): string {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `${count} гость`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} гостя`;
    return `${count} гостей`;
}

export function nightsLabel(count: number): string {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `${count} ночь`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} ночи`;
    return `${count} ночей`;
}

export function routeParam(value: string | string[] | undefined): string {
    if (Array.isArray(value)) return value[0] ?? '';
    return value ?? '';
}

export function errorText(error: unknown): string {
    if (error instanceof Error && error.message) return error.message;
    return 'Не удалось выполнить запрос';
}
