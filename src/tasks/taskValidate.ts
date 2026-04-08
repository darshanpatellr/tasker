import {Request, Response, NextFunction} from "express";
import {ObjectId} from "mongodb";

export function validateCreateTask(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    const {title, description, status, priority, userId} = req.body;

    // Required fields list
    const requiredFields = ["title", "description", "status", "priority", "userId"];

    // Find missing fields
    const missingFields = requiredFields.filter((field) => !req.body[field]);

    if (missingFields.length > 0) {
        res.status(400).json({
            statusCode: 400,
            message: `Missing required fields: ${missingFields.join(", ")}`,
        });
        return;
    }

    // Validate ObjectId
    if (!ObjectId.isValid(userId)) {
        res.status(400).json({
            statusCode: 400,
            message: "Invalid userId format",
        });
        return;
    }

    next();
}


export function validateUserObjectId(req: Request, res: Response, next: NextFunction): void {
    if (!ObjectId.isValid(req.params.userId.toString())) {
        res.status(400).json({statusCode: 400, message: `Invalid userId : ${req.params.userId}`});
        return;
    }
    next();
}

export function validateTaskObjectId(req: Request, res: Response, next: NextFunction): void {
    if (!ObjectId.isValid(req.params.taskId.toString())) {
        res.status(400).json({statusCode: 400, message: `Invalid userId : ${req.params.userId}`});
        return;
    }
    next();
}