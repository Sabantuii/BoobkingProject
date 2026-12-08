export interface RegistrationForm {
    login: string;
    email: string;
    password: string;
    fio: string;
    housingType: 'hotel' | 'apartments';
    wifi: boolean;
    parking: boolean;
}

export interface RegistrationErrors {
    login?: string;
    email?: string;
    password?: string;
    fio?: string;
}