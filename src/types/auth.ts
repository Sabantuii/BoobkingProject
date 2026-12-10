export type RegistrationForm = {
    email: string;
    password: string;
    name: string;
    phoneNumber: string;
};

export type RegistrationErrors = {
    email?: string;
    password?: string;
    name?: string;
    phoneNumber?: string;
};
