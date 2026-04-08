import {Request, Response} from "express";
import bcrypt from "bcrypt";
import * as userModel from './userModel.js';
import {CreateUserBody, UpdateUserBody} from "./userTypes.js";
import {LoginBody} from "../auth/authTypes.js";

// POST /api/users  →  Register new user (public)
export async function createUser(req: Request, res: Response): Promise<void> {
    const {name, email, password, address} = req.body as CreateUserBody;

    const existing = await userModel.findUserByEmail(email);
    if (existing) {
        res.status(409).json({statusCode: 409, message: `User already exists with email: ${email}`});
        return;
    }

    const hashedPassword = await bcrypt.hash(password, Number(process.env.BCRYPT_SALT_ROUNDS));
    const userId = await userModel.createUser({
        name: name,
        email: email,
        password: hashedPassword,
        address: address
    });

    res.status(201).json({
        statusCode: 200,
        message: `User created successfully.`,
        data: {userId: userId, name: name, email: email}
    });
}

// GET /api/users/profile/:userId  →  Single user (protected)
export async function findUserById(req: Request, res: Response): Promise<void> {
    const user = await userModel.findUserById(req.params.userId.toString());

    if (!user) {
        res.status(404).json({statusCode: 404, message: `User not found: ${req.params.userId}`});
    }
    res.status(200).json({
        statusCode: 200,
        message: `User fetched successfully`,
        data: user
    });
}

// PUT /api/users/:userId  →  Update user (protected)
export async function updateUser(req: Request, res: Response): Promise<void> {
    const {name, address} = req.body as UpdateUserBody;

    const result = userModel.updateUser(
        req.params.userId.toString(),
        {name: name, address: address}
    );

    if (!result) {
        res.status(400).json({statusCode: 400, message: 'Invalid user ID'});
        return;
    }

    res.status(200).json({statusCode: 200, message: 'User updated successfully'});
}