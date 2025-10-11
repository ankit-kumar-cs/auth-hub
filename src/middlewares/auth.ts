import { NextFunction, Request, Response } from "express";

export const isAuthenticated = (req: Request, res: Response, next: NextFunction): void => {
    if (req.session?.passport?.user) {
        next();
        return;
    }
    if (req.session?.userInfo?.id) {
        next();
        return;
    }
    res.status(401).send('Unauthorised from middleware');
}