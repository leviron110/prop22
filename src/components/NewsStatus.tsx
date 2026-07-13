import React from 'react';
import { RefreshCw, Wifi, WifiOff, Clock, CheckCircle } from 'lucide-react';

interface NewsStatusProps {
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  onRefresh: () => void;
}

const NewsStatus: React.FC<NewsStatusProps> = ({ loading, error, lastUpdated, onRefresh }) => {
  const formatLastUpdated = (date: Date | null) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            {error ? (
              <WifiOff className="h-4 w-4 text-red-400" />
            ) : (
              <CheckCircle className="h-4 w-4 text-green-400" />
            )}
            <span className="text-sm font-medium text-white">
              Binance News Feed
            </span>
          </div>
          
          {error ? (
            <span className="text-xs text-red-400 bg-red-400/10 px-2 py-1 rounded-full">
              Connection Error
            </span>
          ) : (
            <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
              Live Feed Active
            </span>
          )}
          
          <div className="flex items-center space-x-1 text-xs text-slate-400">
            <Clock className="h-3 w-3" />
            <span>Updated {formatLastUpdated(lastUpdated)}</span>
          </div>
        </div>
        
        <button
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center space-x-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white text-xs rounded-lg transition-colors"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Updating...' : 'Refresh'}</span>
        </button>
      </div>
      
      {!error && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700">
          <div className="flex items-center space-x-4 text-xs text-slate-400">
            <span>📊 10 articles loaded</span>
            <span>🔄 Auto-refresh: 5min</span>
            <span>🏷️ Auto-categorized</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-yellow-400">
            <span>⚡ Powered by Binance</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsStatus;