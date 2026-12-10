export type AuthTokens = {
    ACCESS_TOKEN: string;
    REFRESH_TOKEN: string;
    userId: string;
};

export type UserProfile = {
    id: string;
    email: string;
    name: string;
    phoneNumber?: string;
    avatarURL?: string;
    createdAt: string;
};

export type City = {
    id: string;
    city: string;
    country: string;
    expand?: {
        country?: { id: string; name: string };
    };
};

export type HotelType = {
    id: string;
    type: string;
};

export type Feature = {
    id: string;
    title: string;
    isExtra?: boolean;
};

export type HotelCity = {
    id: string;
    city: string;
    country: { id: string; name: string };
};

export type HotelListItem = {
    id: string;
    name: string;
    description: string;
    address: string;
    rating: number;
    city: HotelCity;
    type: HotelType;
};

export type HotelPhoto = {
    id: string;
    title: string;
    url: string;
};

export type HotelDetail = HotelListItem & {
    photos: HotelPhoto[];
    features: Feature[];
    reviewsAverage: number | null;
};

export type HotelRoom = {
    id: string;
    roomNumber: number;
    isAvaible: boolean;
};

export type RoomCategory = {
    id: string;
    title: string;
    capacity: number;
    price: number;
    rooms: HotelRoom[];
};

export type Review = {
    id: string;
    user: string;
    userName: string;
    hotel: string;
    text: string;
    rating: number;
    date: string;
};

export type QuoteExtra = {
    id: string;
    title: string;
    isExtra: boolean;
};

export type BookingQuote = {
    nights: number;
    price: number;
    extras: QuoteExtra[];
    discount: number;
    total: number;
    guestsNumber: number;
    date_in: string;
    date_out: string;
    hotel: string;
    roomType: string;
};

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type Booking = {
    id: string;
    user: string;
    hotel: string;
    hotelName: string;
    date_in: string;
    date_out: string;
    guestsNumber: number;
    status: BookingStatus;
    total: number;
    dateCreated: string;
    features: { id: string; title: string }[];
};

export type BookingDraft = {
    hotel: string;
    roomType: string;
    date_in: string;
    date_out: string;
    guestsNumber: number;
    features?: string[];
};
