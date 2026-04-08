import {Request, Response} from "express";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import {findUserByEmail} from "../users/userModel.js";
import {LoginBody} from "./authTypes.js";

// POST /api/auth/login
export async function login(req: Request, res: Response): Promise<void> {
    const {email, password} = req.body as LoginBody;

    if (!email || !password) {
        res.status(400).json({
            statusCode: 400,
            message: "Email and Password are required"
        });
        return;
    }

    const user = await findUserByEmail(email);
    if (!user) {
        res.status(401).json({statusCode: 401, message: 'Invalid email or password'});
        return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.status(401).json({statusCode: 401, message: 'Invalid email or password'});
        return;
    }

    const payload = {
        userId: user._id?.toString(),
        email: user.email
    };

    // @ts-ignore
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET as string, {
        expiresIn: (process.env.JWT_EXPIRES_IN as string) || '7d',
    });

    res.status(200).json({
        statusCode: 200,
        data: {
            accessToken: accessToken,
            user: {
                userId: user._id,
                email: user.email,
                name: user.name,
                address: user.address,
            },
        },
    });

}


// GET /api/auth/me
export async function getProfile(req: Request, res: Response): Promise<void> {
    res.status(200).json({
        statusCode: 200,
        message: 'Authenticated user',
        data: req.user
    });
}