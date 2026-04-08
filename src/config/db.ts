import {MongoClient, Db} from 'mongodb';

let client: MongoClient | null = null;
let connectPromise: Promise<MongoClient> | null = null;

export async function connectDB(): Promise<MongoClient> {
    // if already have value
    if (client) return client;
    if (connectPromise) return connectPromise;

    if (!process.env.MONGO_URI) {
        throw new Error('Missing required environment variable: MONGO_URI');
    }

    connectPromise = (async () => {
        const nextClient = new MongoClient(process.env.MONGO_URI as string, {
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000,
        });

        await nextClient.connect();
        client = nextClient;
        console.log('✅  Connected to MongoDB Atlas');
        return client;
    })();

    try {
        return await connectPromise;
    } finally {
        connectPromise = null;
    }
}

export function getDB(): Db {
    if (!client) throw new Error('Database not connected yet. Call connectDB() first.');
    if (!process.env.DB_NAME) throw new Error('Missing required environment variable: DB_NAME');
    return client.db(process.env.DB_NAME);
}