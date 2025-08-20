// Mock data for development when MongoDB is not available

export const mockProducts = [
  {
    _id: 'mock-product-1',
    name: 'Classic White T-Shirt',
    description: 'A comfortable white t-shirt made from 100% cotton.',
    price: 19.99,
    category: 't-shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['white'],
    isFeatured: true,
    image: {
      url: 'https://example.com/mock-tshirt.jpg'
    },
    rating: 4.5,
    numReviews: 10,
    countInStock: 25
  },
  {
    _id: 'mock-product-2',
    name: 'Blue Denim Jeans',
    description: 'Classic blue denim jeans with a straight fit.',
    price: 49.99,
    category: 'jeans',
    sizes: ['30', '32', '34', '36'],
    colors: ['blue'],
    isFeatured: true,
    image: {
      url: 'https://example.com/mock-jeans.jpg'
    },
    rating: 4.2,
    numReviews: 8,
    countInStock: 15
  },
  {
    _id: 'mock-product-3',
    name: 'Black Leather Jacket',
    description: 'Stylish black leather jacket for all occasions.',
    price: 129.99,
    category: 'jackets',
    sizes: ['S', 'M', 'L'],
    colors: ['black'],
    isFeatured: true,
    image: {
      url: 'https://example.com/mock-jacket.jpg'
    },
    rating: 4.8,
    numReviews: 12,
    countInStock: 8
  },
  {
    _id: 'mock-product-4',
    name: 'Navy Blue Suit',
    description: 'Professional navy blue suit for formal occasions.',
    price: 199.99,
    category: 'suits',
    sizes: ['38', '40', '42', '44'],
    colors: ['navy'],
    isFeatured: true,
    image: {
      url: 'https://example.com/mock-suit.jpg'
    },
    rating: 4.6,
    numReviews: 15,
    countInStock: 10
  },
  {
    _id: 'mock-product-5',
    name: 'Brown Leather Shoes',
    description: 'Classic brown leather shoes for a sophisticated look.',
    price: 89.99,
    category: 'shoes',
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['brown'],
    isFeatured: false,
    image: {
      url: 'https://example.com/mock-shoes.jpg'
    },
    rating: 4.3,
    numReviews: 7,
    countInStock: 12
  },
  {
    _id: 'mock-product-6',
    name: 'Designer Sunglasses',
    description: 'Stylish designer sunglasses with UV protection.',
    price: 129.99,
    category: 'accessories',
    sizes: ['One Size'],
    colors: ['black', 'brown'],
    isFeatured: false,
    image: {
      url: 'https://example.com/mock-sunglasses.jpg'
    },
    rating: 4.7,
    numReviews: 9,
    countInStock: 20
  }
];

export const mockUsers = [
  {
    _id: 'mock-user-1',
    name: 'John Doe',
    email: 'john@example.com',
    isAdmin: false
  },
  {
    _id: 'mock-user-2',
    name: 'Admin User',
    email: 'admin@example.com',
    isAdmin: true
  }
];

export const mockOrders = [
  {
    _id: 'mock-order-1',
    user: mockUsers[0]._id,
    orderItems: [
      {
        product: mockProducts[0]._id,
        name: mockProducts[0].name,
        image: mockProducts[0].image.url,
        price: mockProducts[0].price,
        quantity: 2
      }
    ],
    shippingAddress: {
      address: '123 Main St',
      city: 'Boston',
      postalCode: '02108',
      country: 'USA'
    },
    paymentMethod: 'Credit Card',
    paymentResult: {
      id: 'mock-payment-1',
      status: 'completed'
    },
    totalPrice: mockProducts[0].price * 2,
    isPaid: true,
    paidAt: new Date(),
    isDelivered: false
  }
];