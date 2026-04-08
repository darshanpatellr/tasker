import {Request, Response, NextFunction} from "express";
import jwt from 'jsonwebtoken';

export interface JwtPayload {
    userId: string;
    email: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401)
            .json({
                status: 401,
                message: 'Access denied. No token provided.'
            });
    }

    // @ts-ignore
    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({statusCode: 401, message: 'Invalid or expired token.'});
    }

}

