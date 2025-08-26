import express from 'express';
import { configEnv } from './utils/environmentVariable.ts';
import { connectDB } from './utils/dbConnection.ts';
import { getRouter as loginRouter } from './routes/login.ts';
import { getRouter as userRouter } from './routes/user.ts';
import { getRouter as logoutRouter } from './routes/logout.ts';
import cookieParser from 'cookie-parser';
import { createRedisClient } from './utils/redis.ts';
import { configureMiddlewares } from './middlewares/middlewares.ts';
import { isAuthenticated } from './middlewares/auth.ts';

configEnv();
await connectDB();
const redisClient = await createRedisClient();

console.log('Creating the server');
const app = express();

configureMiddlewares(app, { redisClient })
app.use('/api', loginRouter())
app.use('/api', isAuthenticated, userRouter())
app.use('/api', isAuthenticated, logoutRouter())

app.use('/', (req, res) => {
  res.send('hello and welcome')
})

const port = process.env.PORT;
app.listen(port, () => {
  console.log('Server is listening on ', port);
});
