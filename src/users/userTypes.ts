import {ObjectId} from "mongodb";

export interface UserDocument {
    _id?: ObjectId;
    name: string;
    email: string;
    password: string;
    address?: string;
}

export interface CreateUserBody {
    name: string;
    email: string;
    password: string;
    address: string;
}

export interface UpdateUserBody {
    name: string;
    address: string;
}

export type SafeUser = Omit<UserDocument, 'password'>;

