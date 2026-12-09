// src/hooks/use-registration.ts
import { useState } from 'react';
import type { RegistrationForm, RegistrationErrors } from '@/types/auth';

// Начальное состояние формы
const initialForm: RegistrationForm = {
    login: '',
    email: '',
    password: '',
    fio: '',
    housingType: 'hotel',
    wifi: true,
    parking: false,
};

export function useRegistration() {
    // ================================================================
    // useState — локальное состояние компонента.
    // Каждый раз при вызове setX компонент перерисовывается.
    // Аналог Compose: var login by remember { mutableStateOf("") }
    // ================================================================
    const [form, setForm] = useState<RegistrationForm>(initialForm);
    const [errors, setErrors] = useState<RegistrationErrors>({});
    const [isLoading, setIsLoading] = useState(false);

    // Сеттеры для каждого поля (вызываются из onChangeText в TextInput)
    const setLogin = (value: string) => setForm(prev => ({ ...prev, login: value }));
    const setEmail = (value: string) => setForm(prev => ({ ...prev, email: value }));
    const setPassword = (value: string) => setForm(prev => ({ ...prev, password: value }));
    const setFio = (value: string) => setForm(prev => ({ ...prev, fio: value }));


    // ================================================================
    // handleSubmit — аналог onClick на кнопке "Зарегистрироваться"
    // ================================================================
    const handleSubmit = () => {
        // Простая валидация (без БД, только проверка полей)
        const newErrors: RegistrationErrors = {};

        if (!form.login.trim()) newErrors.login = 'Введите логин';
        if (!form.email.trim()) newErrors.email = 'Введите email или телефон';
        if (form.password.length < 8) newErrors.password = 'Не менее 8 символов';
        if (!form.fio.trim()) newErrors.fio = 'Введите ФИО';

        setErrors(newErrors);

        // Если ошибок нет — имитируем регистрацию (alert вместо API)
        if (Object.keys(newErrors).length === 0) {
            setIsLoading(true);
            setTimeout(() => {
                setIsLoading(false);
                alert(`Регистрация (макет):\nЛогин: ${form.login}\nEmail: ${form.email}\nТип жилья: ${form.housingType}`);
            }, 800);
        }
    };

    // Возвращаем всё, что нужно экрану (как expose в ViewModel)
    return {
        form,
        errors,
        isLoading,
        setLogin,
        setEmail,
        setPassword,
        setFio,
        handleSubmit,
    };
}