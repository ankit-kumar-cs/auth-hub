import { User } from "../models/user.ts";
import { compare } from 'bcrypt';
import { generateJwtToken } from "../utils/jwt.ts";
import type { Request, Response } from 'express';
import { COOKIE_CONFIG } from "../utils/constants.ts";

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    const userInfo = await User.findOne({ username });
    if (!userInfo) return res.status(400).send('Invalid credentials');
    
    console.log('userInfo', userInfo);
    const isPasswordCorrect = await compare(password, userInfo.password);
    console.log('isPasswordCorrect', isPasswordCorrect);
    if (isPasswordCorrect) {
        const token = generateJwtToken(userInfo._id.toString());
        console.log('token ', token);
        
        res.cookie('token', token, COOKIE_CONFIG);
        res.send(200)
    }

    else res.status(400).send('Invalid credentials')
}