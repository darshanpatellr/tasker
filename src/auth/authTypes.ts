export interface LoginBody{
    email: string,
    password: string
}

export interface AuthTypes {
    email: string;
    password: string;
}

export interface TokenPayload {
    userId: string;
    email: string;
}