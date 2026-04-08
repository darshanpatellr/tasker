import {ObjectId} from "mongodb";

export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskDocument {
    id?: ObjectId;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    userId: ObjectId;
}

export interface CreateTaskBody{
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    userId: ObjectId;
}

export interface UpdateTaskBody{
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
}