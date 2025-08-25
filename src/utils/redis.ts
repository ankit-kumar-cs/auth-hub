import { createClient, RedisClientType } from "redis";

export const createAndConnectRedisClient = async (): Promise<RedisClientType> => {
    try {
        console.log('connecting to redis...')
        const redisClient = createClient({
            url: 'redis://localhost:6380'
        })
        await redisClient.connect();
        console.log('Redis connected successfully');
        
        return redisClient as RedisClientType;
    } catch (error) {
        console.log('error while connecting to the redis', error);
        throw error;
    }
}