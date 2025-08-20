import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

let cloudinaryClient;

try {
	if (
		process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloudinary_cloud_name' &&
		process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_KEY !== 'your_cloudinary_api_key' &&
		process.env.CLOUDINARY_API_SECRET && process.env.CLOUDINARY_API_SECRET !== 'your_cloudinary_api_secret'
	) {
		cloudinary.config({
			cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
			api_key: process.env.CLOUDINARY_API_KEY,
			api_secret: process.env.CLOUDINARY_API_SECRET,
		});
		cloudinaryClient = cloudinary;
		console.log('Cloudinary connected successfully');
	} else {
		console.log('Cloudinary connection skipped in development mode. Using mock Cloudinary.');
		// Create a mock Cloudinary client for development
		cloudinaryClient = {
			uploader: {
				upload: async () => ({
					public_id: 'mock_public_id',
					secure_url: 'https://example.com/mock-image.jpg'
				})
			}
		};
	}
} catch (error) {
	console.log('Error configuring Cloudinary:', error.message);
	console.log('Using mock Cloudinary client instead.');
	// Create a mock Cloudinary client as fallback
	cloudinaryClient = {
		uploader: {
			upload: async () => ({
				public_id: 'mock_public_id',
				secure_url: 'https://example.com/mock-image.jpg'
			})
		}
	};
}

export default cloudinaryClient;
