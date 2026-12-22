export interface User {
    id: number;
    firstName: string;
    surname: string;
    address: string;
    phoneNumber: string;
    username: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    firstName: string;
    surname: string;
    address: string;
    phoneNumber: string;
    username: string;
    password: string;
}