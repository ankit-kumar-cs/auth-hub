import { User } from "../models/user.ts";
import { compare } from 'bcrypt';
import { generateJwtToken } from "../utils/jwt.ts";
import type { Request, Response } from 'express';
import { COOKIE_CONFIG } from "../utils/constants.ts";

declare module 'express-session' {
  interface SessionData {
    // Add your own custom session properties here
    userInfo?: {
        id: string,
        username: string
    }
  }
}

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const userInfo = (await User.findOne({ username }));
    if (!userInfo) return res.status(400).send('Invalid credentials');
    
    console.log('userInfo', userInfo);
    const isPasswordCorrect = await compare(password, userInfo.password);
    console.log('isPasswordCorrect', isPasswordCorrect);
    if (req.sessionID) {
        req.session.userInfo = {
            id: userInfo._id.toString(),
            username: userInfo.username,
        }
        res.status(200).send('Login successful');
    }

    else res.status(400).send('Invalid credentials')
}