import {Request, Response, NextFunction} from "express";

export function notFound(req: Request, res: Response, next: NextFunction): void {
    res.status(404)
        .json({
            statusCode: 404,
            message: `Route not found: ${req.method} ${req.path}`
        });
}


export function errorHandler(
    err: Error & { status?: number },
    req: Request,
    res: Response,
    nect: NextFunction
): void {
    console.error(`[ERROR] ${err.message}`);
    res.status(err.status || 500)
        .json({
            statusCode: err.status || 500,
            message: err.message || 'Internal Server Error'
        });
}