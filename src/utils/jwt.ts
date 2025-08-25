import jwt from 'jsonwebtoken';

export const generateJwtToken = (userId: string): string => {
    return jwt.sign(
        { userId },
        process.env.JSON_WEB_TOKEN_SECRET, 
        { expiresIn: '10m' }
    )
}