import express from 'express';
import { configEnv } from './utils/environmentVariable.ts';
import { connectDB } from './utils/dbConnection.ts';
import { getRouter as loginRouter } from './routes/login.ts';
import { getRouter as userRouter } from './routes/user.ts';
import cookieParser from 'cookie-parser';
import { createAndConnectRedisClient } from './utils/redis.ts';

configEnv();
await connectDB();
await createAndConnectRedisClient();

console.log('Creating the server');
const app = express();

app.use(express.json())
app.use(cookieParser())
app.use('/api', loginRouter())
app.use('/api', userRouter())
app.use('/', (req, res) => {
  res.send('hello and welcome')
})

const port = process.env.PORT;
app.listen(port, () => {
  console.log('Server is listening on ', port);
});
