import {ObjectId} from "mongodb";
import {getDB} from "../config/db.js";
import {UserDocument, UpdateUserBody} from "./userTypes.js";
import * as net from "node:net";

const collection = () => getDB().collection<UserDocument>('users');

export async function createUser(data: UserDocument): Promise<ObjectId> {
    const result = await collection().insertOne(data);
    return result.insertedId;
}

export async function findUserByEmail(email: string): Promise<UserDocument | null> {
    return await collection().findOne({email});
}

export async function findAllUSeres(): Promise<UserDocument[]> {
    return collection().find({}, {projection: {password: 0}}).toArray();
}

export async function findUserById(id: string): Promise<UserDocument | null> {
    return collection().findOne(
        {_id: new ObjectId(id)},
        {projection: {password: 0}}
    );
}

export async function updateUser(userId: string, data: UpdateUserBody) {
    if (!ObjectId.isValid(userId)) return null;
    return collection().updateOne(
        {_id: new ObjectId(userId)},
        {$set: {...data}}
    );
}