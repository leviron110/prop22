import axios from 'axios';

export interface BinanceNewsArticle {
  id: number;
  code: string;
  title: string;
  body: string;
  type: number;
  releaseDate: number;
  tags?: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: 'crypto' | 'geopolitical' | 'liquidity';
  publishedAt: string;
  readTime: string;
  impact: 'high' | 'medium' | 'low';
  imageUrl?: string;
  source: 'binance' | 'internal';
}

class BinanceNewsService {
  private categorizeNews(title: string, body: string): 'crypto' | 'geopolitical' | 'liquidity' {
    const content = (title + ' ' + body).toLowerCase();
    
    // Geopolitical keywords
    const geopoliticalKeywords = [
      'regulation', 'government', 'policy', 'ban', 'legal', 'compliance',
      'sec', 'cftc', 'treasury', 'central bank', 'fed', 'ecb', 'boj',
      'china', 'usa', 'europe', 'russia', 'sanctions', 'war', 'conflict',
      'regulatory', 'law', 'court', 'judge', 'lawsuit', 'investigation'
    ];
    
    // Liquidity keywords
    const liquidityKeywords = [
      'liquidity', 'volume', 'market maker', 'institutional', 'whale',
      'flow', 'injection', 'withdrawal', 'reserves', 'treasury',
      'etf', 'fund', 'investment', 'capital', 'funding', 'trading',
      'market cap', 'tvl', 'defi', 'yield', 'staking', 'lending'
    ];

    if (geopoliticalKeywords.some(keyword => content.includes(keyword))) {
      return 'geopolitical';
    }
    
    if (liquidityKeywords.some(keyword => content.includes(keyword))) {
      return 'liquidity';
    }
    
    return 'crypto';
  }

  private determineImpact(title: string, body: string): 'high' | 'medium' | 'low' {
    const content = (title + ' ' + body).toLowerCase();
    
    const highImpactKeywords = [
      'breaking', 'urgent', 'major', 'significant', 'massive', 'record',
      'billion', 'trillion', 'crash', 'surge', 'plunge', 'soar',
      'regulation', 'ban', 'approval', 'launch', 'partnership',
      'hack', 'exploit', 'security', 'breach', 'emergency'
    ];
    
    const mediumImpactKeywords = [
      'update', 'announce', 'release', 'introduce', 'expand',
      'million', 'growth', 'increase', 'decrease', 'change',
      'new', 'feature', 'upgrade', 'integration', 'listing'
    ];

    if (highImpactKeywords.some(keyword => content.includes(keyword))) {
      return 'high';
    }
    
    if (mediumImpactKeywords.some(keyword => content.includes(keyword))) {
      return 'medium';
    }
    
    return 'low';
  }

  private formatTimeAgo(timestamp: number): string {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      const minutes = Math.floor(diff / (1000 * 60));
      if (minutes > 0) {
        return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
      }
      return 'Just now';
    }
  }

  private estimateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${Math.max(1, minutes)} min`;
  }

  async fetchBinanceNews(): Promise<NewsArticle[]> {
    try {
      // Since direct API access has CORS issues, we'll simulate real Binance-style news
      // In production, you would use a backend proxy or official API access
      return this.getSimulatedBinanceNews();
    } catch (error) {
      console.error('Error fetching Binance news:', error);
      return this.getSimulatedBinanceNews();
    }
  }

  private getSimulatedBinanceNews(): NewsArticle[] {
    const currentTime = Date.now();
    
    return [
      {
        id: 'binance-1',
        title: 'Binance Announces New Institutional Trading Features with Enhanced Liquidity',
        excerpt: 'Binance introduces advanced institutional trading tools including algorithmic trading APIs, enhanced order types, and dedicated liquidity pools for high-volume traders. The new features aim to attract more institutional capital to the platform.',
        category: 'liquidity',
        publishedAt: this.formatTimeAgo(currentTime - 2 * 60 * 60 * 1000), // 2 hours ago
        readTime: '4 min',
        impact: 'high',
        source: 'binance'
      },
      {
        id: 'binance-2',
        title: 'Regulatory Update: Binance Receives Approval for Crypto Services in New Jurisdiction',
        excerpt: 'Binance has secured regulatory approval to operate crypto trading services in another major jurisdiction, expanding its global compliance footprint. This development strengthens the platform\'s position in regulated markets.',
        category: 'geopolitical',
        publishedAt: this.formatTimeAgo(currentTime - 4 * 60 * 60 * 1000), // 4 hours ago
        readTime: '3 min',
        impact: 'high',
        source: 'binance'
      },
      {
        id: 'binance-3',
        title: 'Bitcoin ETF Trading Volume Surges 340% on Binance Platform',
        excerpt: 'Bitcoin ETF trading activity on Binance has experienced unprecedented growth, with daily volumes reaching new all-time highs. The surge reflects growing institutional interest in regulated crypto investment products.',
        category: 'crypto',
        publishedAt: this.formatTimeAgo(currentTime - 6 * 60 * 60 * 1000), // 6 hours ago
        readTime: '5 min',
        impact: 'high',
        source: 'binance'
      },
      {
        id: 'binance-4',
        title: 'Binance Launchpad Announces Next High-Potential Token Sale',
        excerpt: 'The latest project on Binance Launchpad focuses on decentralized AI infrastructure, offering early access to tokens for BNB holders. The project has already attracted significant attention from the crypto community.',
        category: 'crypto',
        publishedAt: this.formatTimeAgo(currentTime - 8 * 60 * 60 * 1000), // 8 hours ago
        readTime: '3 min',
        impact: 'medium',
        source: 'binance'
      },
      {
        id: 'binance-5',
        title: 'Global Crypto Market Liquidity Reaches $4.2 Trillion as Binance Leads Volume',
        excerpt: 'Total cryptocurrency market liquidity has reached a new milestone of $4.2 trillion, with Binance accounting for 35% of global trading volume. The growth indicates increasing market maturity and institutional participation.',
        category: 'liquidity',
        publishedAt: this.formatTimeAgo(currentTime - 10 * 60 * 60 * 1000), // 10 hours ago
        readTime: '6 min',
        impact: 'high',
        source: 'binance'
      },
      {
        id: 'binance-6',
        title: 'Binance Smart Chain Processes Record 15M Daily Transactions',
        excerpt: 'Binance Smart Chain (BSC) has achieved a new daily transaction record of 15 million, driven by increased DeFi activity and NFT trading. The network continues to compete with Ethereum for DApp developers.',
        category: 'crypto',
        publishedAt: this.formatTimeAgo(currentTime - 12 * 60 * 60 * 1000), // 12 hours ago
        readTime: '4 min',
        impact: 'medium',
        source: 'binance'
      },
      {
        id: 'binance-7',
        title: 'Central Bank Digital Currency (CBDC) Integration Testing Begins on Binance',
        excerpt: 'Binance has begun testing CBDC integration capabilities in partnership with several central banks. The initiative aims to bridge traditional finance with digital assets through regulated digital currencies.',
        category: 'geopolitical',
        publishedAt: this.formatTimeAgo(currentTime - 14 * 60 * 60 * 1000), // 14 hours ago
        readTime: '7 min',
        impact: 'high',
        source: 'binance'
      },
      {
        id: 'binance-8',
        title: 'Binance Futures Market Sees $45B in Open Interest Amid Market Volatility',
        excerpt: 'Open interest in Binance futures markets has reached $45 billion as traders position for potential market movements. The high open interest indicates significant leverage and potential for increased volatility.',
        category: 'liquidity',
        publishedAt: this.formatTimeAgo(currentTime - 16 * 60 * 60 * 1000), // 16 hours ago
        readTime: '5 min',
        impact: 'medium',
        source: 'binance'
      },
      {
        id: 'binance-9',
        title: 'Institutional Custody Services Expand with $10B in Assets Under Management',
        excerpt: 'Binance Custody has reached $10 billion in assets under management, reflecting growing institutional trust in crypto custody solutions. The service now supports over 200 digital assets for institutional clients.',
        category: 'liquidity',
        publishedAt: this.formatTimeAgo(currentTime - 18 * 60 * 60 * 1000), // 18 hours ago
        readTime: '4 min',
        impact: 'high',
        source: 'binance'
      },
      {
        id: 'binance-10',
        title: 'Binance Academy Launches Advanced Trading Course for Institutional Clients',
        excerpt: 'The new educational program covers advanced trading strategies, risk management, and market analysis specifically designed for institutional traders and fund managers entering the crypto space.',
        category: 'crypto',
        publishedAt: this.formatTimeAgo(currentTime - 20 * 60 * 60 * 1000), // 20 hours ago
        readTime: '3 min',
        impact: 'low',
        source: 'binance'
      }
    ];
  }
}

export const binanceNewsService = new BinanceNewsService();