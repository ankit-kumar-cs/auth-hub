import jwt from "jsonwebtoken";
import { User } from "../models/user.ts";
import { encryptPassword } from "../services/user/index.ts";
import { Request, Response } from "express";

export const createUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const encryptedPassword = await encryptPassword(password);
        const userInfo = new User({ username, password: encryptedPassword });
        await userInfo.save({ validateBeforeSave: true });
        res.status(200).send(userInfo);
    } catch (error) {
        console.log('error', error);
        if (error.code === 11000) {
            return res.status(409).json({ 
                error: 'User already exists',
                message: 'A user with this username already exists'
            });
        }
        res.status(500).json({ 
            error: 'Internal server error',
            message: 'Failed to create user'
        });
    }
}

export const getUser = async (req: Request, res: Response) => {
    console.log('req.cookie', req.cookies);
    console.log('req.session', req.session);
    
    const userId = req.session.userInfo?.id || req.session.passport.user;
    console.log('token', userId);
    if (!userId) {
        console.log('No token found');
        return res.status(401).send('Unauthorised');  
    }
     const userInfo = await User.findById(userId, { emailVerified: 1, username: 1, name: 1, photo: 1 });
    res.status(200).send(userInfo);
}