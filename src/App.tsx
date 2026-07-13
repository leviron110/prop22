import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import NewsCard from './components/NewsCard';
import FeaturedArticle from './components/FeaturedArticle';
import MarketOverview from './components/MarketOverview';
import NewsStatus from './components/NewsStatus';
import { useBinanceNews } from './hooks/useBinanceNews';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  
  const { news, loading, error, lastUpdated, refetch } = useBinanceNews();

  const filteredNews = useMemo(() => {
    return news.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [news, searchTerm, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-950">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FeaturedArticle />
        
        <NewsStatus 
          loading={loading}
          error={error}
          lastUpdated={lastUpdated}
          onRefresh={refetch}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {activeCategory === 'all' ? 'Latest News from Binance' : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} News`}
              </h2>
              <span className="text-slate-400 text-sm">
                {filteredNews.length} article{filteredNews.length !== 1 ? 's' : ''} found
              </span>
            </div>
            
            {loading && news.length === 0 ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
                <p className="text-slate-400 text-lg">Loading latest news from Binance...</p>
              </div>
            ) : filteredNews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-400 text-lg">No articles found matching your criteria.</p>
                <p className="text-slate-500 text-sm mt-2">Try adjusting your search or category filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredNews.map(article => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
          
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <MarketOverview />
              
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Live Binance Updates</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Get real-time news and analysis directly from Binance's official news feed.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Auto-refresh:</span>
                    <span className="text-green-400">Every 5 minutes</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Source:</span>
                    <span className="text-blue-400">Binance Official</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Categories:</span>
                    <span className="text-slate-300">Auto-classified</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Subscribe to TradePulse</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Get the latest market insights and Binance news delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;