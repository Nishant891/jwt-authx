import { createActivation, createUser, findUser, findUserById, generateAccessToken, generateRefreshToken, updateRefreshToken, verifyActivation } from "../services/user.service";
import { User } from "../types/user.types";
import { Request, Response } from "express";
import { HandleError } from "../utils/error.handler";
import { sendEmail } from "../utils/sendEmail";
import { clearAuthCookies, setAccessCookie, setAuthCookies } from "../utils/cookies";
import { PasswordRegex } from "../schemas/users.schema";
import bcrypt from "bcrypt";
import { randomInt } from "crypto";
import dotenv from "dotenv";
import { customRequest } from "../middlewares/auth.middleware";

dotenv.config();

export const createNewUser = async (req: Request, res: Response) => {
  const { token, code } = req.body;
  try {
    if (typeof token !== "string" || typeof code !== "string") {
      return res.status(400).json({
        success: false,
        message: "OTP is required",
      });
    }
    const activation = await verifyActivation(token, code);
    if (!activation) {
      return res.status(400).json({
        success: false,
        message: "Incorrect or expired OTP",
      });
    }
    const user = await createUser({
      username: activation.username,
      email: activation.email,
      password: activation.password,
    });
    const accessToken = await generateAccessToken(user._id);
    const refreshToken = await generateRefreshToken(user._id);
    user.refreshToken = refreshToken;
    await user.save({validateBeforeSave: true});
    setAuthCookies(res, accessToken, refreshToken);
    res.status(200).json({
      success: true,
      accessToken: accessToken,
      refreshToken: refreshToken,
      message: "User created successfull",
    });
  } catch (err) {
    res.status(400).json(HandleError(err));
  }
};

export const createOTP = async (req: Request, res: Response) => {
  const userData = req.body as User;

  try {
    if (typeof userData.email !== "string" || typeof userData.password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
    if (!PasswordRegex.test(userData.password)) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters with an uppercase letter, a lowercase letter, a number and a symbol",
      });
    }

    const user = await findUser(userData.email);

    if (user) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    userData.password = hashedPassword;

    const { token, activationCode } = await createActivationCode(userData);

    if (!(await sendEmail(userData.email, activationCode))) {
      return res.status(500).json({
        success: false,
        message: "OTP cannot be sent",
      });
    }

    res.status(200).json({
      success: true,
      message: "OTP is sent. Check your mailbox.",
      payload: { token },
    });
  } catch (err) {
    res.status(400).json(HandleError(err));
  }
};

export const createActivationCode = async (user: User) => {
  const activationCode = randomInt(100000, 1000000).toString();
  const activation = await createActivation(user, activationCode);
  return {
    token: activation._id.toString(),
    activationCode,
  };
};

export const loginUser = async (req: Request, res: Response) => {
  const userData = req.body as User;

  try {
    if (typeof userData.email !== "string" || typeof userData.password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await findUser(userData.email);

    if (!user || !(await bcrypt.compare(userData.password, user.password))) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }

    const accessToken = await generateAccessToken(user._id);
    const refreshToken = await generateRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save({validateBeforeSave: true});
    setAuthCookies(res, accessToken, refreshToken);
    res
    .status(200)
    .json({
      accessToken : accessToken,
      refreshToken : refreshToken,
      success: true,
      message: "User loggedIn successfully",
    });
  } catch (err) {
    res.status(400).json(HandleError(err));
  }
};

export const checkCookies = async (req: customRequest, res: Response) => {
  try {
    const user = await findUserById(req.userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }
    res.status(200).json({
      success: true,
      user: {
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(400).json(HandleError(err));
  }
};

export const refreshAccessToken = async (req: customRequest, res: Response) => {
  try {
    const accessToken = await generateAccessToken(req.userId);
    setAccessCookie(res, accessToken);
    res.status(200).json({
      success: true,
      accessToken: accessToken,
      message: "Token refreshed successfully",
    });
  } catch (err) {
    res.status(400).json(HandleError(err));
  }
};

export const logoutUser = async(req:customRequest, res: Response) => {
  try {
    await updateRefreshToken(req.userId);
    clearAuthCookies(res);
    res
    .status(200)
    .json({
      success: true,
      message: "User logged out successfully"
    })
  } catch (err) {
    res.status(400).json(HandleError(err));
  }
}

