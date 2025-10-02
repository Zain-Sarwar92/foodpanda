import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(
      `mongodb://localhost:27017/${process.env.Mongo_DB_URI}`
    );

    console.log(`✅ MongoDB connected`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDb;
