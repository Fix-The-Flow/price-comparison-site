'use client';

import { ExternalLink, Star, Truck } from 'lucide-react';
import { stores } from '@/lib/database';

interface SearchResultsProps {
  data: {
    query: string;
    results: any[];
    totalResults: number;
    timestamp: string;
  };
}

export default function SearchResults({ data }: SearchResultsProps) {
  const { query, results, totalResults } = data;

  const getStoreLogo = (storeId: string) => {
    const store = stores.find(s => s.id === storeId);
    return store?.name || storeId;
  };

  const getStoreColor = (storeId: string) => {
    const colors: Record<string, string> = {
      amazon: 'border-orange-200 bg-orange-50',
      walmart: 'border-blue-200 bg-blue-50',
      target: 'border-red-200 bg-red-50'
    };
    return colors[storeId] || 'border-gray-200 bg-gray-50';
  };

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No results found for "{query}"
        </h3>
        <p className="text-gray-600">
          Try searching for a different product or check your spelling.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b">
        <h3 className="text-xl font-semibold text-gray-900">
          Search Results for "{query}"
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Found {totalResults} results across {stores.length} stores
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {results.map((item, index) => (
          <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-start space-x-4">
              {/* Store Badge */}
              <div className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold border-2 ${getStoreColor(item.storeId)}`}>
                {getStoreLogo(item.storeId)}
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  Product #{index + 1} - {query}
                </h4>
                
                {/* Price */}
                <div className="flex items-baseline space-x-2 mb-2">
                  <span className="text-2xl font-bold text-green-600">
                    ${item.price.toFixed(2)}
                  </span>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="text-lg text-gray-500 line-through">
                      ${item.originalPrice.toFixed(2)}
                    </span>
                  )}
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="text-sm text-red-600 font-semibold">
                      Save ${(item.originalPrice - item.price).toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Stock & Shipping */}
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                  <span className={`flex items-center ${item.inStock ? 'text-green-600' : 'text-red-600'}`}>
                    <span className={`w-2 h-2 rounded-full mr-1 ${item.inStock ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    {item.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  <span className="flex items-center">
                    <Truck className="w-4 h-4 mr-1" />
                    {item.shippingInfo}
                  </span>
                </div>

                {/* Rating (placeholder) */}
                <div className="flex items-center space-x-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">(4.2/5 - 1,234 reviews)</span>
                </div>

                {/* Action Button */}
                <a
                  href={item.affiliateUrl || item.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  View Deal
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More (for future implementation) */}
      <div className="bg-gray-50 px-6 py-4 text-center border-t">
        <p className="text-sm text-gray-600">
          Showing {results.length} of {totalResults} results
        </p>
      </div>
    </div>
  );
}
