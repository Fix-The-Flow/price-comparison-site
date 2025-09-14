// Simple in-memory database for MVP
// We'll use this for initial development, then migrate to a real database

export interface Store {
  id: string;
  name: string;
  domain: string;
  logoUrl: string;
  affiliateBaseUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  rating?: number;
  reviewCount?: number;
}

export interface ProductPrice {
  id: string;
  productId: string;
  storeId: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  shippingInfo: string;
  productUrl: string;
  affiliateUrl?: string;
  lastUpdated: Date;
}

// In-memory data store for MVP
export const stores: Store[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    domain: 'amazon.com',
    logoUrl: '/logos/amazon.png',
    affiliateBaseUrl: 'https://amazon.com/dp/'
  },
  {
    id: 'walmart',
    name: 'Walmart',
    domain: 'walmart.com',
    logoUrl: '/logos/walmart.png',
    affiliateBaseUrl: 'https://walmart.com/ip/'
  },
  {
    id: 'target',
    name: 'Target',
    domain: 'target.com',
    logoUrl: '/logos/target.png',
    affiliateBaseUrl: 'https://target.com/p/'
  }
];

export const products: Product[] = [];
export const productPrices: ProductPrice[] = [];

// Helper functions
export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
}

export function getProductPrices(productId: string): ProductPrice[] {
  return productPrices
    .filter(price => price.productId === productId)
    .sort((a, b) => a.price - b.price); // Sort by price ascending
}

export function getAllStores(): Store[] {
  return stores;
}