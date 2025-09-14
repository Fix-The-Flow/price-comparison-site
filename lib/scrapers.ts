import axios from 'axios';
import * as cheerio from 'cheerio';
import { Product, ProductPrice, Store } from './database';

// User agents to rotate for scraping
const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0'
];

interface ScrapedProduct {
  name: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating?: number;
  inStock: boolean;
  productUrl: string;
  description: string;
}

export class ProductScraper {
  private getRandomUserAgent(): string {
    return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
  }

  private async fetchPage(url: string): Promise<cheerio.CheerioAPI | null> {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': this.getRandomUserAgent(),
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1',
        },
        timeout: 10000
      });
      
      return cheerio.load(response.data);
    } catch (error) {
      console.error(`Error fetching ${url}:`, error);
      return null;
    }
  }

  // Generic Amazon scraper (simplified for demo)
  async scrapeAmazon(searchQuery: string): Promise<ScrapedProduct[]> {
    const searchUrl = `https://www.amazon.com/s?k=${encodeURIComponent(searchQuery)}`;
    const $ = await this.fetchPage(searchUrl);
    
    if (!$) return [];

    const products: ScrapedProduct[] = [];

    // Amazon search results selector (simplified)
    $('[data-component-type="s-search-result"]').each((index, element) => {
      if (index >= 5) return false; // Limit to 5 results for demo

      const $el = $(element);
      const name = $el.find('h2 a span').first().text().trim();
      const priceText = $el.find('.a-price-whole').first().text().trim();
      const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
      const imageUrl = $el.find('img').first().attr('src') || '';
      const productUrl = 'https://amazon.com' + $el.find('h2 a').first().attr('href');
      
      if (name && price > 0) {
        products.push({
          name,
          price,
          imageUrl,
          productUrl,
          inStock: true,
          description: name
        });
      }
    });

    return products;
  }

  // Generic Walmart scraper (simplified for demo)
  async scrapeWalmart(searchQuery: string): Promise<ScrapedProduct[]> {
    // For demo purposes, return mock data since Walmart has anti-bot protection
    return [
      {
        name: `Walmart ${searchQuery} - Premium Brand`,
        price: Math.random() * 50 + 10,
        imageUrl: 'https://via.placeholder.com/200x200?text=Walmart+Product',
        productUrl: `https://walmart.com/search?query=${encodeURIComponent(searchQuery)}`,
        inStock: true,
        description: `High quality ${searchQuery} available at Walmart`
      },
      {
        name: `Walmart ${searchQuery} - Economy Brand`,
        price: Math.random() * 30 + 5,
        imageUrl: 'https://via.placeholder.com/200x200?text=Walmart+Economy',
        productUrl: `https://walmart.com/search?query=${encodeURIComponent(searchQuery)}`,
        inStock: true,
        description: `Budget-friendly ${searchQuery} option`
      }
    ];
  }

  // Generic Target scraper (simplified for demo)
  async scrapeTarget(searchQuery: string): Promise<ScrapedProduct[]> {
    // For demo purposes, return mock data
    return [
      {
        name: `Target ${searchQuery} - Designer Collection`,
        price: Math.random() * 60 + 15,
        imageUrl: 'https://via.placeholder.com/200x200?text=Target+Designer',
        productUrl: `https://target.com/s?searchTerm=${encodeURIComponent(searchQuery)}`,
        inStock: true,
        description: `Stylish ${searchQuery} from Target's designer collection`
      }
    ];
  }

  // Main search function that scrapes all stores
  async searchAllStores(query: string, stores: Store[]): Promise<ProductPrice[]> {
    const allResults: ProductPrice[] = [];
    
    for (const store of stores) {
      try {
        let scrapedProducts: ScrapedProduct[] = [];
        
        switch (store.id) {
          case 'amazon':
            scrapedProducts = await this.scrapeAmazon(query);
            break;
          case 'walmart':
            scrapedProducts = await this.scrapeWalmart(query);
            break;
          case 'target':
            scrapedProducts = await this.scrapeTarget(query);
            break;
        }

        // Convert scraped products to ProductPrice format
        scrapedProducts.forEach((product, index) => {
          allResults.push({
            id: `${store.id}-${Date.now()}-${index}`,
            productId: `${query}-${index}`,
            storeId: store.id,
            price: product.price,
            originalPrice: product.originalPrice,
            inStock: product.inStock,
            shippingInfo: 'Standard shipping available',
            productUrl: product.productUrl,
            affiliateUrl: this.generateAffiliateUrl(store, product.productUrl),
            lastUpdated: new Date()
          });
        });

      } catch (error) {
        console.error(`Error scraping ${store.name}:`, error);
      }
    }

    return allResults;
  }

  private generateAffiliateUrl(store: Store, originalUrl: string): string {
    // This is where you'd add your affiliate tracking
    // For now, just return the original URL
    return originalUrl;
  }
}

export const scraper = new ProductScraper();