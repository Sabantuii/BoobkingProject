import { API_BASE_URL } from '@/constants/api';
import {
    clearSession,
    getAccessToken,
    getRefreshToken,
    getUserId,
    saveSession,
    setAccessToken,
} from '@/services/session';
import type {
    AuthTokens,
    Booking,
    BookingDraft,
    BookingQuote,
    City,
    Feature,
    HotelDetail,
    HotelListItem,
    HotelType,
    Review,
    RoomCategory,
    UserProfile,
} from '@/types/api';

type Envelope<T> = {
    status: number;
    data: T;
    error?: { name: string; text: string };
};

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

const STATUS_TEXT: Record<number, string> = {
    400: 'Проверьте введённые данные',
    401: 'Нужно войти в аккаунт',
    403: 'Сессия истекла',
    404: 'Не найдено',
    500: 'Ошибка сервера',
};

let refreshInFlight: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
    const refresh = await getRefreshToken();
    if (!refresh) {
        await clearSession();
        throw new ApiError(403, 'Сессия истекла. Войдите снова');
    }
    const data = await request<{ accessToken: string }>('/token', {
        method: 'POST',
        body: { REFRESH_TOKEN: refresh },
        auth: false,
    });
    await setAccessToken(data.accessToken);
    return data.accessToken;
}

type RequestOptions = {
    method?: string;
    body?: unknown;
    auth?: boolean;
    retried?: boolean;
};

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const headers: Record<string, string> = {};
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';

    if (options.auth) {
        const token = await getAccessToken();
        if (!token) throw new ApiError(401, 'Нужно войти в аккаунт');
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: options.method ?? 'GET',
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    if (response.status === 403 && options.auth && !options.retried) {
        if (!refreshInFlight) {
            refreshInFlight = refreshAccessToken().finally(() => {
                refreshInFlight = null;
            });
        }
        try {
            await refreshInFlight;
        } catch (error) {
            await clearSession();
            throw error;
        }
        return request<T>(path, { ...options, retried: true });
    }

    const raw = await response.text();
    let payload: Envelope<T> | null = null;
    if (raw) {
        try {
            payload = JSON.parse(raw) as Envelope<T>;
        } catch {
            payload = null;
        }
    }

    if (!response.ok) {
        throw new ApiError(
            response.status,
            payload?.error?.text ?? STATUS_TEXT[response.status] ?? 'Не удалось выполнить запрос',
        );
    }

    return (payload?.data ?? (undefined as T));
}

function query(params: Record<string, string | number | undefined>): string {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === '') continue;
        search.set(key, String(value));
    }
    const text = search.toString();
    return text ? `?${text}` : '';
}

export async function register(body: {
    email: string;
    password: string;
    name: string;
    phoneNumber?: string;
}): Promise<AuthTokens> {
    const data = await request<AuthTokens>('/auth/reg', { method: 'POST', body });
    await saveSession(data);
    return data;
}

export async function login(body: { email: string; password: string }): Promise<AuthTokens> {
    const data = await request<AuthTokens>('/auth/login', { method: 'POST', body });
    await saveSession(data);
    return data;
}

export async function fetchProfile(): Promise<UserProfile> {
    const userId = await getUserId();
    if (!userId) throw new ApiError(401, 'Нужно войти в аккаунт');
    return request<UserProfile>(`/users/${userId}`, { auth: true });
}

export async function updateProfile(body: { name?: string; phoneNumber?: string }): Promise<UserProfile> {
    const userId = await getUserId();
    if (!userId) throw new ApiError(401, 'Нужно войти в аккаунт');
    return request<UserProfile>(`/users/${userId}`, { method: 'PATCH', body, auth: true });
}

export function fetchCities(): Promise<City[]> {
    return request<City[]>('/cities');
}

export function fetchHotelTypes(): Promise<HotelType[]> {
    return request<HotelType[]>('/hotel-types');
}

export function fetchFeatures(): Promise<Feature[]> {
    return request<Feature[]>('/features');
}

export function fetchHotels(params: {
    city?: string;
    country?: string;
    type?: string;
    minRating?: number;
    maxRating?: number;
    feature?: string;
    guests?: number;
    minPrice?: number;
    maxPrice?: number;
}): Promise<HotelListItem[]> {
    return request<HotelListItem[]>(`/hotels${query(params)}`);
}

export function fetchHotel(id: string): Promise<HotelDetail> {
    return request<HotelDetail>(`/hotels/${id}`);
}

export function fetchRooms(hotelId: string): Promise<RoomCategory[]> {
    return request<RoomCategory[]>(`/hotels/${hotelId}/rooms`);
}

export function fetchHotelReviews(hotelId: string): Promise<Review[]> {
    return request<Review[]>(`/hotels/${hotelId}/reviews`);
}

export function quoteBooking(body: BookingDraft): Promise<BookingQuote> {
    return request<BookingQuote>('/bookings/quote', { method: 'POST', body, auth: true });
}

export function createBooking(body: BookingDraft): Promise<Booking> {
    return request<Booking>('/bookings', { method: 'POST', body, auth: true });
}

export function fetchBookings(): Promise<Booking[]> {
    return request<Booking[]>('/bookings', { auth: true });
}

export function cancelBooking(id: string): Promise<Booking> {
    return request<Booking>(`/bookings/${id}`, { method: 'PATCH', auth: true });
}

export function createReview(body: { hotel: string; rating: number; text?: string }): Promise<Review> {
    return request<Review>('/reviews', { method: 'POST', body, auth: true });
}
