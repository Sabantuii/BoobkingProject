import { useState } from 'react';
import { router } from 'expo-router';
import { register } from '@/services/api';
import type { RegistrationErrors, RegistrationForm } from '@/types/auth';
import { errorText } from '@/lib/format';

const initialForm: RegistrationForm = {
    email: '',
    password: '',
    name: '',
    phoneNumber: '',
};

export function useRegistration() {
    const [form, setForm] = useState<RegistrationForm>(initialForm);
    const [errors, setErrors] = useState<RegistrationErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const setEmail = (value: string) => setForm(prev => ({ ...prev, email: value }));
    const setPassword = (value: string) => setForm(prev => ({ ...prev, password: value }));
    const setName = (value: string) => setForm(prev => ({ ...prev, name: value }));
    const setPhoneNumber = (value: string) => setForm(prev => ({ ...prev, phoneNumber: value }));

    const handleSubmit = async () => {
        const newErrors: RegistrationErrors = {};
        if (!form.email.trim()) newErrors.email = 'Введите email';
        if (form.password.length < 8) newErrors.password = 'Не менее 8 символов';
        if (!form.name.trim()) newErrors.name = 'Введите ФИО';
        if (form.phoneNumber.trim().length > 16) newErrors.phoneNumber = 'Не длиннее 16 символов';

        setErrors(newErrors);
        setSubmitError('');
        if (Object.keys(newErrors).length > 0) return;

        setIsLoading(true);
        try {
            await register({
                email: form.email.trim(),
                password: form.password,
                name: form.name.trim(),
                phoneNumber: form.phoneNumber.trim() || undefined,
            });
            router.replace('/search_hostel');
        } catch (error) {
            setSubmitError(errorText(error));
        } finally {
            setIsLoading(false);
        }
    };

    return {
        form,
        errors,
        isLoading,
        submitError,
        setEmail,
        setPassword,
        setName,
        setPhoneNumber,
        handleSubmit,
    };
}
