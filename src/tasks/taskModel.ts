import {ObjectId} from "mongodb";
import {getDB} from "../config/db.js";
import {TaskDocument, UpdateTaskBody} from "./taskTypes.js";

const collection = () => getDB().collection<TaskDocument>('tasks');

export async function creatTask(data: TaskDocument): Promise<ObjectId> {
    const result = await collection().insertOne(data);
    return result.insertedId;
}

export async function getTaskListByUserId(userId: string): Promise<TaskDocument[]> {
    if (!ObjectId.isValid(userId)) {
        return [];
    }

    return await collection().find({
        "userId": userId
    }).toArray();
}

export async function updateTask(taskId: string, data: UpdateTaskBody): Promise<number> {
    const result = await collection().updateOne(
        {
            _id: new ObjectId(taskId)
        },
        {
            $set: {
                ...data
            }
        }
    );
    return result.matchedCount;
}

export async function deleteTask(taskId: string): Promise<number> {
    const result = await collection().deleteOne(
        {
            _id: new ObjectId(taskId)
        }
    );
    return result.deletedCount;
}