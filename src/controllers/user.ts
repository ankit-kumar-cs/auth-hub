import jwt from "jsonwebtoken";
import { User } from "../models/user.ts";
import { encryptPassword } from "../services/user/index.ts";
import { Request, Response } from "express";

export const createUser = async (req, res) => {
    try {
        console.log('In the post call');   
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

export const getUser = (req: Request, res: Response) => {
    const token = req.cookies.token;
    console.log('token', token);
    if (!token) {
        console.log('No token found');
        return res.status(401).send('Unauthorised');  
    }
    const x = jwt.verify(token, process.env.JSON_WEB_TOKEN_SECRET);
    console.log('x', x)
    res.status(200).send(x)
}