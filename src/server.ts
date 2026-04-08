import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import {connectDB} from "./config/db.js";

const PORT = process.env.PORT || 8080;
process.on('uncaughtException', (err: Error) => {
    console.error(`❌  Uncaught Exception: ${err.message}`);
    console.error(err.stack);
    setTimeout(() => process.exit(1), 250);
});

process.on('unhandledRejection', (reason: unknown) => {
    const msg = reason instanceof Error ? reason.message : String(reason);
    console.error(`❌  Unhandled Rejection: ${msg}`);
    setTimeout(() => process.exit(1), 250);
});

async function startServer(): Promise<void>{
    try {
        console.log('🚀  Starting server...');

        app.listen(PORT, () => {
            console.log(`🚀  Server listening on http://localhost:${PORT}`);
        });

        await connectDB();
        console.log('✅  Database connection established');

    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`❌  Failed to start server: ${msg}`);
        setTimeout(() => process.exit(1), 250);
    }
}

startServer().then(r => {
    console.log('🟢 Server is running...');
});