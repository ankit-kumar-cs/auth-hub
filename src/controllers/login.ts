import { User } from "../models/user.ts";
import { compare } from 'bcrypt';
import { generateJwtToken } from "../utils/jwt.ts";
import type { Request, Response } from 'express';
import { COOKIE_CONFIG } from "../utils/constants.ts";
import passport from "passport";
import GoogleStrategy from 'passport-google-oauth20';

declare module 'express-session' {
  interface SessionData {
    // Add your own custom session properties here
    userInfo?: {
        id: string,
        username?: string
    },
    passport?: {
        user: Pick<GoogleStrategy.Profile, 'id'>
    }
  }
}

declare global {
  namespace Express {
    interface User {
        username?: string,
        name?: string,
        photo?: string,
        emailVerified?: boolean
    }
  }
}

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const userInfo = (await User.findOne({ username }, { emailVerified: 1, username: 1, name: 1, photo: 1, password: 1 }));
    console.log('Userinfo here', userInfo);
    
    if (!userInfo) return res.status(400).send('Invalid credentials');
    
    console.log('userInfo', userInfo);
    const isPasswordCorrect = await compare(password, userInfo.password);
    console.log('isPasswordCorrect', isPasswordCorrect);
    if (req.sessionID) {
        req.session.userInfo = {
            id: userInfo._id.toString(),
            username: userInfo.username,
        }
        const { password, username, emailVerified, _id } = userInfo;
        res.status(200).send({ username, emailVerified, _id });
    }

    else res.status(400).send('Invalid credentials')
}