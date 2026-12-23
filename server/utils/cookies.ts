import { CookieOptions, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};

export const setAccessCookie = (res: Response, accessToken: string) => {
  res.cookie("accessTokenCookie", accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
};

export const setAuthCookies = (res: Response, accessToken: string, refreshToken: string) => {
  setAccessCookie(res, accessToken);
  res.cookie("refreshTokenCookie", refreshToken, { ...cookieOptions, maxAge: 3 * 24 * 60 * 60 * 1000 });
};

export const clearAuthCookies = (res: Response) => {
  res.clearCookie("accessTokenCookie", cookieOptions);
  res.clearCookie("refreshTokenCookie", cookieOptions);
};
