import {Request, Response, NextFunction} from "express";
import {ObjectId} from "mongodb";

export function validateCreateUser(req: Request, res: Response, next: NextFunction): void {
    const {name, email, password} = req.body;

    if (!name || !email || !password || !name.trim().length) {
        res.status(400).json({statusCode: 400, message: 'name, email, and password are required'});
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        res.status(400).json({statusCode: 400, message: 'Invalid email format'});
        return;
    }

    if ((password as string).length < 6) {
        res.status(400).json({statusCode: 400, message: 'password must be at least 6 characters'});
        return;
    }

    next();
}

export function validateObjectId(req: Request, res: Response, next: NextFunction): void {
    if (!ObjectId.isValid(req.params.userId.toString())) {
        res.status(400).json({statusCode: 400, message: `Invalid ID format: ${req.params.userId}`});
        return;
    }
    next();
}