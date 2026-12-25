import express from 'express';
import config from './config/config.js';
import publicNewsRoutes from './routes/public/news.routes.js';
import usersRouter from './routes/admin/users.routes.js';
import authRouter from './routes/admin/auth.routes.js';
import categoryRouter from './routes/admin/category.routes.js';
import articleRouter from './routes/admin/article.routes.js';
import commentRouter from './routes/admin/comment.routes.js';
import publicCommentRoutes from './routes/public/comment.routes.js';

const app = express();

app.use(express.json());

// Public Routes
app.use('/api/news', publicNewsRoutes);
app.use("/api/comments", publicCommentRoutes);

// Admin Routes
app.use('/api/admin/', authRouter);
app.use("/api/admin/users", usersRouter);
app.use("/api/admin/category", categoryRouter);
app.use("/api/admin/article", articleRouter);
app.use("/api/admin/comments", commentRouter);

const PORT = config.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})