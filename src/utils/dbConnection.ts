import mongoose from "mongoose";

export const connectDB = async () => {
    console.log('connection to the database');
    
    await mongoose.connect(process.env.DB_ENDPOINT);
    console.log('Database connected successfully');
    return mongoose;
}

export default mongoose;
