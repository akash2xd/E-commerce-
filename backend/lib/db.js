import mongoose from "mongoose";

export const connectDB = async () => {
	try {
		if (!process.env.MONGO_URI || process.env.MONGO_URI === 'mongodb://localhost:27017/mern-ecommerce') {
			console.log("MongoDB connection skipped in development mode. Using mock data.");
			return;
		}
		const conn = await mongoose.connect(process.env.MONGO_URI);
		console.log(`MongoDB connected: ${conn.connection.host}`);
	} catch (error) {
		console.log("Error connecting to MONGODB", error.message);
		console.log("Continuing without MongoDB connection in development mode.");
	}
};
