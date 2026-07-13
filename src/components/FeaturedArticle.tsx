import React from 'react';
import { Clock, TrendingUp, ArrowUpRight, ExternalLink } from 'lucide-react';

const FeaturedArticle: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-800/50 rounded-xl p-8 mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
          Featured Analysis
        </span>
        <span className="text-blue-400 text-sm">• High Impact</span>
        <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full">
          <ExternalLink className="h-3 w-3 text-yellow-400" />
          <span className="text-xs font-medium text-yellow-400">Live from Binance</span>
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
        Binance Institutional Trading Volume Hits Record $2.3T as Global Liquidity Surges
      </h2>
      
      <p className="text-slate-200 text-lg mb-6 leading-relaxed">
        Unprecedented institutional capital flows through Binance as global crypto liquidity reaches 
        new heights. Our analysis reveals massive arbitrage opportunities emerging from regulatory 
        clarity and institutional adoption across major markets.
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-slate-300">
          <time className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>1 hour ago</span>
          </time>
          <span>•</span>
          <span>6 min read</span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <TrendingUp className="h-4 w-4" />
            <span>Trending on Binance</span>
          </span>
        </div>
        
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
          <span>Read Full Analysis</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default FeaturedArticle;