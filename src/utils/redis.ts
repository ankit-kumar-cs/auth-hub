import { RedisStore } from "connect-redis";
import { createClient, RedisClientType } from "redis";

export const createRedisClient = async (): Promise<RedisClientType> => {
    const redisPort = process.env.REDIS_PORT;
    try {
        const client = createClient({
            url: `redis://localhost:${redisPort}`
        })
        await client.connect();
        return client as RedisClientType;
    } catch (error) {
        console.log('Error while creating the redis client', error);
        throw error;
    }
}

export const createRedisStore = (client: RedisClientType, storeName: string): RedisStore => {
    try {
        console.log('Creating the story with name: ', storeName);
        return new RedisStore({ client, prefix: storeName });
    } catch (error) {
        console.log('Error while creating the redis store.', error);
        throw error;
    }
}