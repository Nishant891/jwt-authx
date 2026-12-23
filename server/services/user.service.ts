import {UserModel} from "../schemas/users.schema"
import { ActivationModel } from "../schemas/activation.schema";
import { User } from "../types/user.types";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from 'dotenv';

dotenv.config();

export const createUser = async (UserData : User) => {
    return await UserModel.create(UserData);
} 

export const findUser = async (email : string) => {
    return await UserModel.findOne({email});
} 

export const findUserById = async (userId : string) => {
    return await UserModel.findById(userId);
}

export const createActivation = async (userData : User, code : string) => {
    const hashedCode = await bcrypt.hash(code, 10);
    return await ActivationModel.create({
        username: userData.username,
        email: userData.email,
        password: userData.password,
        code: hashedCode
    });
}

export const verifyActivation = async (token : string, code : string) => {
    const activation = await ActivationModel.findOneAndUpdate(
        { _id: token, attempts: { $lt: 5 }, createdAt: { $gt: new Date(Date.now() - 10 * 60 * 1000) } },
        { $inc: { attempts: 1 } }
    );
    if (!activation || !(await bcrypt.compare(code, activation.code))) {
        return null;
    }
    return await ActivationModel.findByIdAndDelete(token);
}

export const updateRefreshToken = async (userId : string) => {
    await UserModel.findByIdAndUpdate(userId, {
        $set: { refreshToken: "" } 
    });
}

export const generateAccessToken = async (userId : Object) => {
    const accessToken = jwt.sign({
        userId,
        type: "access"
    },
    process.env.ACTIVATION_SECRET,
    {
        expiresIn : "15m"
    })
    return accessToken;
}

export const generateRefreshToken = async (userId: Object) => {
    const refresToken = jwt.sign({
        userId,
        type: "refresh"
    },
    process.env.ACTIVATION_SECRET,
    {
        expiresIn : "3d"
    })
    return refresToken;
}
