import express, {Application} from "express";
import {loggerMiddleware} from "./middleware/loggerMiddleware.js";
import {notFound, errorHandler} from "./middleware/errorHandler.js";
import authRoutes from "./auth/authRoutes.js";
import userRoutes from "./users/userRoutes.js";
import taskRoutes from "./tasks/taskRoutes.js";
import {validateObjectId} from "./users/userValidate.js";

const app: Application = express();

app.use(express.json());
app.use(loggerMiddleware);

app.get('/health', (req, res) => {
    res.status(200).json({statusCode: 200, message: '🟢 Server is running'});
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);


app.use(notFound);
app.use(errorHandler);


export default app;