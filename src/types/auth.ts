// Описываем форму регистрации. Аналог data class в Kotlin.
export type RegistrationForm = {
    login: string;
    email: string;
    password: string;
    fio: string;
    housingType: 'hotel' | 'apartments';
    wifi: boolean;
    parking: boolean;
};

// Ошибки валидации (пока пустые, без БД)
export type RegistrationErrors = {
    login?: string;
    email?: string;
    password?: string;
    fio?: string;
};