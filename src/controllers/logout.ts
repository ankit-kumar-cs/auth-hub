import { Request, Response } from "express";

export const logout = async (req: Request, res: Response) => {
    console.log('req.session', req.session);
    
    if (!req.sessionID) return res.status(401).send('Login required');
    
    req.session.destroy((error) => {
        console.log('error', error);
    })
    res.clearCookie('authhubtoken');
    res.status(200).send('Logout successful');
}