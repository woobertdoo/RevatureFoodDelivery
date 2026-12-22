import type { LoginRequest, LoginResponse } from '../models/User';

export const login = async (
    request: LoginRequest,
): Promise<LoginResponse> => {
    if (!request.username.trim() || !request.password) {
        throw new Error('Username and password are required.');
    }

    return {
        token: 'mock-auth-token',
        user: {
            id: 1,
            firstName: 'Demo',
            surname: 'User',
            address: '123 Main Street',
            phoneNumber: '555-0100',
            username: request.username,
        },
    };
};
