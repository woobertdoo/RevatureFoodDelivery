export interface User {
    id: number;
    firstName: string;
    surname: string;
    address: string;
    phoneNumber: string;
    username: string;
    password: string;
}

export type AuthUser = Omit<User, 'password'>;

export type LoginRequest = Pick<User, 'username' | 'password'>;

export interface LoginResponse {
    token: string;
    user: AuthUser;
}

export interface RegisterRequest {
    firstName: string;
    surname: string;
    address: string;
    phoneNumber: string;
    username: string;
    password: string;
}