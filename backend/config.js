import dotenv from 'dotenv';

// .env dosyasını yükle
dotenv.config();

export const config = {
  port: process.env.PORT || 3000
};

export const mongoDBURL = process.env.MONGODB_URL;
