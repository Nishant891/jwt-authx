"use client";
import {atom} from "jotai";

export const activationTokenState = atom('');

export const userState = atom({
    username: "",
    email: ""
});