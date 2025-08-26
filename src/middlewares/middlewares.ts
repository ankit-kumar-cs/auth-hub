import { Application } from "express";
import session from "express-session";
import { createRedisStore } from "../utils/redis.ts";
import { COOKIE_CONFIG } from "../utils/constants.ts";
import express from 'express';
import cookieParser from "cookie-parser";
import { RedisClientType } from "redis";

interface MiddlewareConfig {
    redisClient: RedisClientType;
}

export const configureMiddlewares = (app: Application, config: MiddlewareConfig): void => {
    if (!process.env.TOKEN_SECRET) {
        throw new Error('TOKEN_SECRET environment variable is required');
    }
    app.use(cookieParser());
    app.use(express.json());
    app.use(
        session({
            name: "authhubtoken",
            store: createRedisStore(config.redisClient, 'authhub:'),
            secret: process.env.TOKEN_SECRET,
            resave: false,
            saveUninitialized: false,
            cookie: COOKIE_CONFIG
        }));
    app.use((req, res, next) => {
        console.log('Session ID:', req.sessionID);
        console.log('Session data:', JSON.stringify(req.session));
        console.log('req.cookie', req.cookies)
        next();
    });
}