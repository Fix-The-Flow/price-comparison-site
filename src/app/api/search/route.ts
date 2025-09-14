import { NextRequest, NextResponse } from 'next/server';
import { scraper } from '@/lib/scrapers';
import { stores } from '@/lib/database';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Search query is required' }, { status: 400 });
  }

  try {
    // Search all stores for the query
    const results = await scraper.searchAllStores(query, stores);
    
    // Group results by product name similarity and sort by price
    const groupedResults = groupSimilarProducts(results);
    
    return NextResponse.json({
      query,
      results: groupedResults,
      totalResults: results.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { error: 'Failed to search products' },
      { status: 500 }
    );
  }
}

// Group similar products together for better comparison
function groupSimilarProducts(results: any[]) {
  // For MVP, we'll just sort by price and return top results
  // In production, you'd implement more sophisticated product matching
  return results
    .sort((a, b) => a.price - b.price)
    .slice(0, 20); // Limit to top 20 results
}