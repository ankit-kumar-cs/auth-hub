import express, { Router } from "express";
import { handleException } from "../utils/utils.ts";
import { logout } from "../controllers/logout.ts";

export const getRouter = () => {
    const router = express.Router();
    router.post('/', handleException(logout));
    return Router().use('/logout', router);
}