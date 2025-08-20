import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

// Create a mock Redis client for development with token storage
const tokenStorage = new Map();

const mockRedisClient = {
	set: async (key, value, expireFlag, expireTime) => {
		tokenStorage.set(key, value);
		return true;
	},
	get: async (key) => {
		return tokenStorage.get(key) || null;
	},
	del: async (key) => {
		tokenStorage.delete(key);
		return true;
	},
	expire: async () => true,
	// Add event emitter methods to prevent errors
	on: () => mockRedisClient,
	once: () => mockRedisClient,
	off: () => mockRedisClient,
	removeAllListeners: () => mockRedisClient
};

let redisClient;

// Check if we should use a real Redis connection
const useRealRedis = process.env.UPSTASH_REDIS_URL && 
                    !['your_upstash_redis_url', 'development_redis_url'].includes(process.env.UPSTASH_REDIS_URL);

if (useRealRedis) {
	try {
		redisClient = new Redis(process.env.UPSTASH_REDIS_URL);
		console.log('Redis connected successfully');
	} catch (error) {
		console.log('Error connecting to Redis:', error.message);
		console.log('Using mock Redis client instead.');
		redisClient = mockRedisClient;
	}
} else {
	console.log('Redis connection skipped in development mode. Using mock Redis.');
	redisClient = mockRedisClient;
}

export const redis = redisClient;
