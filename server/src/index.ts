import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';
import { connectDB } from "../utils/db";
import {router} from "../route/router"

dotenv.config();

if (!process.env.ACTIVATION_SECRET) {
    throw new Error("ACTIVATION_SECRET is required");
}

const app = express();

app.set("trust proxy", Number(process.env.TRUST_PROXY) || 0);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

const corsOptions = {
    origin: process.env.FRONTEND_URI, 
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type,Authorization', 
    credentials: true
};

app.use(cors(corsOptions));

app.use(router);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    const status = err.status || 500;
    res.status(status).json({
        success: false,
        message: status < 500 ? "Invalid request" : "Something went wrong"
    });
});

const PORT = process.env.PORT || 8000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Authx is online on ${PORT}`);
    });
});
