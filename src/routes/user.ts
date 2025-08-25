import { Router } from 'express';
import { handleException } from '../utils/utils.ts';
import { createUser, getUser } from '../controllers/user.ts';
import { USER } from '../paths/user.ts';

export const getRouter = () => {
    console.log('In the getRouter');
    
    const router = Router();
    router.post('/', handleException(createUser));
    router.get('/', handleException(getUser));

    return Router().use(USER.ROOT, router);
}