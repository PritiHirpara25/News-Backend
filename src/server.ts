import express from 'express';
import config from './config/config.js';

const app = express();

app.use(express.json());

const PORT = config.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})