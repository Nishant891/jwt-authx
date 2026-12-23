import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
import { findUserById } from "../services/user.service";
import { clearAuthCookies } from "../utils/cookies";

interface DecodedJWT {
    userId: string;
    type: string;
    iat: number;
    exp: number;
}  
  
export interface customRequest extends Request{
     userId: string
}

dotenv.config();

export const verifyUser = async (req: customRequest, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.refreshTokenCookie || req.body.refreshToken;
    
        if(!token){
            throw new Error("Unauthorized access");
        }
    
        const secret = process.env.ACTIVATION_SECRET;
        const decodedJWT = jwt.verify(token, secret) as DecodedJWT;
        const user = await findUserById(decodedJWT.userId);
        if(decodedJWT.type !== "refresh" || !user || user.refreshToken !== token){
            throw new Error("Unable to verify JWT")
        }
        
        req.userId = decodedJWT.userId

        next()
        
    } catch (error) {
        clearAuthCookies(res);
        res.status(401).json({
            success: false,
            message: "Unauthorized access"
        });
    }

}

export const verifyAccessToken = (req: customRequest, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.accessTokenCookie || req.headers.authorization?.replace("Bearer ", "");
        const decodedJWT = jwt.verify(token, process.env.ACTIVATION_SECRET) as DecodedJWT;
        if(decodedJWT.type !== "access"){
            throw new Error("Unable to verify JWT")
        }

        req.userId = decodedJWT.userId

        next()

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Unauthorized access"
        });
    }
}
