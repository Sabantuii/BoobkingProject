import { useState } from 'react';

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

export function useRegistration() {
    const [form, setForm] = useState<RegistrationForm>({
        login: '',
        email: '',
        password: '',
        fio: '',
        housingType: 'hotel',
        wifi: false,
        parking: false,
    });
    const [errors, setErrors] = useState<RegistrationErrors>({});
    const [isLoading, setIsLoading] = useState(false);

    const setLogin = (value: string) =>
        setForm((prev) => ({ ...prev, login: value }));
    const setEmail = (value: string) =>
        setForm((prev) => ({ ...prev, email: value }));
    const setPassword = (value: string) =>
        setForm((prev) => ({ ...prev, password: value }));
    const setFio = (value: string) =>
        setForm((prev) => ({ ...prev, fio: value }));
    const setHousingType = (value: 'hotel' | 'apartments') =>
        setForm((prev) => ({ ...prev, housingType: value }));
    const setWifi = (value: boolean) =>
        setForm((prev) => ({ ...prev, wifi: value }));
    const setParking = (value: boolean) =>
        setForm((prev) => ({ ...prev, parking: value }));

    const validate = (): boolean => {
        const next: RegistrationErrors = {};
        if (!form.login.trim()) next.login = 'Введите логин';
        if (!form.email.trim()) next.email = 'Введите email или телефон';
        if (form.password.length < 8) next.password = 'Не менее 8 символов';
        if (!form.fio.trim()) next.fio = 'Введите ФИО';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;
        setIsLoading(true);
        // TODO: отправка на API
        setIsLoading(false);
    };

    return {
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
    };
}