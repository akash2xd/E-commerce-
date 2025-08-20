import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Check if we're in development mode or MongoDB is not configured
const isDevelopment = !process.env.MONGO_URI || process.env.MONGO_URI === 'mongodb://localhost:27017/mern-ecommerce';

// Mock user storage for development mode
let mockUsers = [];
let mockUserIdCounter = 1;

// Create a test user for development
const createTestUser = async () => {
	const salt = await bcrypt.genSalt(10);
	const hashedPassword = await bcrypt.hash('password123', salt);
	
	mockUsers.push({
		_id: String(mockUserIdCounter++),
		name: 'Test User',
		email: 'test@example.com',
		password: hashedPassword,
		cartItems: [],
		role: 'customer',
		createdAt: new Date(),
		updatedAt: new Date()
	});
};

// Create an admin user for development
const createAdminUser = async () => {
	const salt = await bcrypt.genSalt(10);
	const hashedPassword = await bcrypt.hash('admin123', salt);
	
	mockUsers.push({
		_id: String(mockUserIdCounter++),
		name: 'Admin User',
		email: 'admin@example.com',
		password: hashedPassword,
		cartItems: [],
		role: 'admin',
		createdAt: new Date(),
		updatedAt: new Date()
	});
};

// Initialize mock users
if (isDevelopment) {
	createTestUser();
	createAdminUser();
	console.log('Created mock users for development');
}

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "Name is required"],
		},
		email: {
			type: String,
			required: [true, "Email is required"],
			unique: true,
			lowercase: true,
			trim: true,
		},
		password: {
			type: String,
			required: [true, "Password is required"],
			minlength: [6, "Password must be at least 6 characters long"],
		},
		cartItems: [
			{
				quantity: {
					type: Number,
					default: 1,
				},
				product: {
					type: mongoose.Schema.Types.ObjectId,
					ref: "Product",
				},
			},
		],
		role: {
			type: String,
			enum: ["customer", "admin"],
			default: "customer",
		},
	},
	{
		timestamps: true,
	}
);

// Pre-save hook to hash password before saving to database
userSchema.pre("save", async function (next) {
	if (!this.isModified("password")) return next();

	try {
		const salt = await bcrypt.genSalt(10);
		this.password = await bcrypt.hash(this.password, salt);
		next();
	} catch (error) {
		next(error);
	}
});

userSchema.methods.comparePassword = async function (password) {
	return bcrypt.compare(password, this.password);
};

// Create a mock User model for development mode
const MockUserModel = {
	findOne: async (query) => {
		if (!query) return null;
		
		let user = null;
		if (query.email) {
			user = mockUsers.find(u => u.email === query.email);
		} else if (query._id) {
			user = mockUsers.find(u => u._id === query._id);
		}
		
		if (user) {
			// Add comparePassword method to the user object
			user.comparePassword = async (password) => {
				return bcrypt.compare(password, user.password);
			};
			
			// Add save method
			user.save = async () => {
				user.updatedAt = new Date();
				return user;
			};
		}
		
		return user;
	},
	
	findById: async (id) => {
		const user = mockUsers.find(u => u._id === id);
		
		if (user) {
			// Create a copy without the password for select(-password)
			const userWithoutPassword = { ...user };
			delete userWithoutPassword.password;
			
			// Add save method
			userWithoutPassword.save = async () => {
				// Update the original user in the mockUsers array
				const index = mockUsers.findIndex(u => u._id === id);
				if (index !== -1) {
					mockUsers[index] = { ...mockUsers[index], ...userWithoutPassword, updatedAt: new Date() };
				}
				return userWithoutPassword;
			};
			
			return userWithoutPassword;
		}
		
		return null;
	},
	
	create: async (userData) => {
		const newUser = {
			_id: String(mockUserIdCounter++),
			...userData,
			cartItems: [],
			role: userData.role || 'customer',
			createdAt: new Date(),
			updatedAt: new Date()
		};
		
		// Hash the password
		const salt = await bcrypt.genSalt(10);
		newUser.password = await bcrypt.hash(newUser.password, salt);
		
		mockUsers.push(newUser);
		
		// Add comparePassword method
		newUser.comparePassword = async (password) => {
			return bcrypt.compare(password, newUser.password);
		};
		
		// Add save method
		newUser.save = async () => {
			newUser.updatedAt = new Date();
			return newUser;
		};
		
		return newUser;
	},
	
	select: function() {
		return this;
	}
};

// Use the mock model in development mode, otherwise use mongoose model
const User = isDevelopment ? MockUserModel : mongoose.model("User", userSchema);

export default User;
