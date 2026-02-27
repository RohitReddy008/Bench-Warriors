export interface Product {
  id: string
  title: string
  price: number
  image: string
  seller: {
    name: string
    reputation: number
    verified: boolean
  }
  category: string
  likes: number
  views: number
  hasAR: boolean
  location: string
  description?: string
}

export const products: Product[] = [
  {
    id: '1',
    title: 'Hand-painted Canvas Art',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400',
    seller: { name: 'Priya Sharma', reputation: 98, verified: true },
    category: 'Paintings',
    likes: 45,
    views: 230,
    hasAR: true,
    location: 'Netaji Subhash Chandra Bose Block, Room 204',
    description: 'Beautiful hand-painted canvas art featuring abstract designs. Perfect for dorm rooms and study spaces. Each piece is unique and created with high-quality acrylic paints.'
  },
  {
    id: '2',
    title: 'Custom Macrame Wall Hanging',
    price: 800,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400',
    seller: { name: 'Rahul Verma', reputation: 95, verified: true },
    category: 'Handmade Crafts',
    likes: 32,
    views: 156,
    hasAR: true,
    location: 'Sardar Vallabhbhai Patel Block, Workshop',
    description: 'Handcrafted macrame wall hanging made with premium cotton rope. Adds a bohemian touch to any space. Each piece is carefully knotted by hand.'
  },
  {
    id: '3',
    title: 'Handcrafted Silver Earrings',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    seller: { name: 'Ananya Patel', reputation: 99, verified: true },
    category: 'Jewelry',
    likes: 67,
    views: 340,
    hasAR: false,
    location: 'Sardar Vallabhbhai Patel Block, Design Studio',
    description: 'Elegant handcrafted silver earrings with intricate designs. Made from 925 sterling silver. Perfect for daily wear or special occasions.'
  },
  {
    id: '4',
    title: 'Custom Digital Portrait',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    seller: { name: 'Arjun Singh', reputation: 97, verified: true },
    category: 'Digital Art',
    likes: 89,
    views: 450,
    hasAR: false,
    location: 'CS Lab 3',
    description: 'Professional digital portrait artwork created using industry-standard software. High-resolution files provided. Perfect gift for loved ones.'
  },
  {
    id: '5',
    title: 'Ceramic Coffee Mug Set',
    price: 600,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
    seller: { name: 'Sneha Reddy', reputation: 94, verified: true },
    category: 'Pottery',
    likes: 28,
    views: 180,
    hasAR: true,
    location: 'Pottery Workshop',
    description: 'Set of 2 handmade ceramic coffee mugs. Microwave and dishwasher safe. Each mug has unique glazing patterns.'
  },
  {
    id: '6',
    title: 'Tie-Dye Cotton T-Shirt',
    price: 450,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400',
    seller: { name: 'Karan Mehta', reputation: 92, verified: true },
    category: 'Clothing',
    likes: 41,
    views: 210,
    hasAR: true,
    location: 'Fashion Lab',
    description: 'Hand tie-dyed cotton t-shirt with vibrant colors. 100% cotton, comfortable fit. Each piece has a unique pattern.'
  }
]
