import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';

const MarketOverview: React.FC = () => {
  const marketData = [
    { name: 'BTC/USD', price: '$67,840', change: '+2.34%', trend: 'up' },
    { name: 'ETH/USD', price: '$3,420', change: '-1.12%', trend: 'down' },
    { name: 'SOL/USD', price: '$185.50', change: '+5.67%', trend: 'up' },
    { name: 'VIX', price: '18.45', change: '+0.89%', trend: 'up' },
  ];

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
          <Activity className="h-5 w-5 text-blue-400" />
          <span>Market Overview</span>
        </h3>
        <span className="text-xs text-slate-400">Live • Updated 2m ago</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {marketData.map((item, index) => (
          <div key={index} className="bg-slate-900 rounded-lg p-4 border border-slate-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-300">{item.name}</span>
              <div className={`flex items-center space-x-1 ${
                item.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {item.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span className="text-xs font-medium">{item.change}</span>
              </div>
            </div>
            <div className="text-lg font-bold text-white">{item.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;