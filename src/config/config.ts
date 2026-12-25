import dotenv from 'dotenv';

dotenv.config();

const config = {
    PORT: Number(process.env.PORT) || 5000,
}

export default config;