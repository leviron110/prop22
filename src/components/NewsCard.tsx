import React from 'react';
import { Clock, TrendingUp, Globe, BarChart3, ArrowUpRight, ExternalLink } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  impact: 'high' | 'medium' | 'low';
  imageUrl?: string;
  source?: 'binance' | 'internal';
}

interface NewsCardProps {
  article: NewsArticle;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'crypto':
      return TrendingUp;
    case 'geopolitical':
      return Globe;
    case 'liquidity':
      return BarChart3;
    default:
      return TrendingUp;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'crypto':
      return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
    case 'geopolitical':
      return 'text-red-400 bg-red-400/10 border-red-400/20';
    case 'liquidity':
      return 'text-green-400 bg-green-400/10 border-green-400/20';
    default:
      return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
  }
};

const getImpactBadge = (impact: string) => {
  switch (impact) {
    case 'high':
      return 'bg-red-500/20 text-red-400 border border-red-500/30';
    case 'medium':
      return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
    case 'low':
      return 'bg-green-500/20 text-green-400 border border-green-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
  }
};

const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const Icon = getCategoryIcon(article.category);
  const categoryColors = getCategoryColor(article.category);
  const impactBadge = getImpactBadge(article.impact);

  return (
    <article className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/20 group cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${categoryColors}`}>
            <Icon className="h-3 w-3" />
            <span className="text-xs font-medium capitalize">{article.category}</span>
          </div>
          {article.source === 'binance' && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full">
              <ExternalLink className="h-3 w-3 text-yellow-400" />
              <span className="text-xs font-medium text-yellow-400">Binance</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${impactBadge}`}>
            {article.impact.toUpperCase()}
          </span>
          <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
        {article.title}
      </h3>

      <p className="text-slate-300 mb-4 line-clamp-3 leading-relaxed">
        {article.excerpt}
      </p>

      <div className="flex items-center justify-between text-sm text-slate-400">
        <div className="flex items-center space-x-4">
          <time className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{article.publishedAt}</span>
          </time>
          <span>•</span>
          <span>{article.readTime} read</span>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;