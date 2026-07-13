import { useState, useEffect } from 'react';
import { binanceNewsService, NewsArticle } from '../services/binanceNewsService';

export const useBinanceNews = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const articles = await binanceNewsService.fetchBinanceNews();
      setNews(articles);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to fetch news from Binance');
      console.error('Error fetching Binance news:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchNews, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    news,
    loading,
    error,
    lastUpdated,
    refetch: fetchNews
  };
};