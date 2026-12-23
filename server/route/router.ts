import express from "express";
import { checkCookies, createOTP, createNewUser, loginUser, logoutUser, refreshAccessToken } from "../controllers/user.controller";
import { Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import { verifyAccessToken, verifyUser } from "../middlewares/auth.middleware";

export const router = express.Router();

const limiter = () => rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    message: {
        success: false,
        message: "Too many requests, please try again later"
    }
});

router.get("/", (req:Request, res:Response) => {
    res.send("<h1>Hello! This is Alpha.</h1>")
})

router.post("/signup", limiter(), createNewUser);

router.post("/verification", limiter(), createOTP);

router.post("/login", limiter(), loginUser);

router.post("/logout", verifyUser, logoutUser);

router.post("/refresh", verifyUser, refreshAccessToken);

router.get("/checkCookies", verifyAccessToken, checkCookies);

router.get('/favicon.ico', (req, res) => {
    res.status(404).send('Favicon not found');
});

router.all('*', (req:Request, res:Response) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
})


