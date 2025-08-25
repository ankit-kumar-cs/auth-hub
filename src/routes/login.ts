import { Router } from 'express';
import { LOGIN } from '../paths/login.ts';
import { handleException } from '../utils/utils.ts';
import { login } from '../controllers/login.ts';

export const getRouter = () => {
    console.log('In the getRouter');
    
    const router = Router();
    router.post('/', handleException(login))

    return Router().use(LOGIN.ROOT, router);
}