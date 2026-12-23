import { Schema, model } from "mongoose";
import { isEmail } from 'validator';

export const PasswordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()\-_=+\\|[\]{};:'",<.>/?]).{6,}$/;

const UserSchema = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: (v: string) => isEmail(v),
      message: 'Invalid email address'
    }
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  refreshToken: {
    type: String,
  }
});

export const UserModel = model("User", UserSchema);
