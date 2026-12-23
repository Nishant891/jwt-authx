import { Schema, model } from "mongoose";
import { isEmail } from 'validator';

const ActivationSchema = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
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
  code: {
    type: String,
    required: true,
  },
  attempts: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 600,
  }
});

export const ActivationModel = model("Activation", ActivationSchema);
