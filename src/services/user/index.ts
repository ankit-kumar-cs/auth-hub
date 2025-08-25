import { hash, genSalt } from 'bcrypt';

export const encryptPassword = async (password: string): Promise<string> => {
    const salt = await genSalt(10);
    return await hash(password, salt);
}