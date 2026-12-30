import express, { Application } from 'express';
import articleRouter from './routes/admin/article.routes.js';
import authRouter from './routes/admin/auth.routes.js';
import categoryRouter from './routes/admin/category.routes.js';
import commentRouter from './routes/admin/comment.routes.js';
import usersRouter from './routes/admin/users.routes.js';
import publicCommentRoutes from './routes/public/comment.routes.js';
import publicNewsRoutes from './routes/public/news.routes.js';
import cors from 'cors';
import config from './config/config.js';
import cookieParser from 'cookie-parser';
import { authMiddleware } from './middleware/auth.middleware.js';
import { adminMiddleware } from './middleware/admin.middleware.js';
import settingRouter from './routes/admin/settings.routes.js';
import dashboardRouter from './routes/admin/dashboard.routes.js';
import errorMiddleware from './middleware/error.middleware.js';
import notFoundMiddleware from './middleware/not-found.middleware.js';

const app: Application = express();

app.use(cors({
    origin: config.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Public Routes
app.use('/api/news', publicNewsRoutes);
app.use("/api/comments", publicCommentRoutes);

// Admin Routes
app.use('/api/admin/', authRouter);
app.use("/api/admin/users", authMiddleware, adminMiddleware, usersRouter);
app.use("/api/admin/category", authMiddleware, categoryRouter);
app.use("/api/admin/article", authMiddleware, articleRouter);
app.use("/api/admin/comments", authMiddleware, commentRouter);
app.use('/api/admin/settings', authMiddleware, adminMiddleware, settingRouter);
app.use('/api/admin/dashboard', authMiddleware, dashboardRouter);

// 404 Not Found
app.use(notFoundMiddleware);

// Error Handling Middleware
app.use(errorMiddleware);

export default app;