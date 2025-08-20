import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

let stripeClient;

try {
	if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'your_stripe_secret_key') {
		stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
		console.log('Stripe connected successfully');
	} else {
		console.log('Stripe connection skipped in development mode. Using mock Stripe.');
		// Create a mock Stripe client for development
		stripeClient = {
			checkoutSessions: {
				create: async () => ({ url: '#mock-checkout-url' })
			},
			paymentIntents: {
				create: async () => ({ client_secret: 'mock_client_secret' })
			}
		};
	}
} catch (error) {
	console.log('Error connecting to Stripe:', error.message);
	console.log('Using mock Stripe client instead.');
	// Create a mock Stripe client as fallback
	stripeClient = {
		checkoutSessions: {
			create: async () => ({ url: '#mock-checkout-url' })
		},
		paymentIntents: {
			create: async () => ({ client_secret: 'mock_client_secret' })
		}
	};
}

export const stripe = stripeClient;
