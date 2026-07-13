export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: 'crypto' | 'geopolitical' | 'liquidity';
  publishedAt: string;
  readTime: string;
  impact: 'high' | 'medium' | 'low';
  imageUrl?: string;
}

export const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Bitcoin ETF Inflows Reach Record $2.1B as Institutional Adoption Accelerates',
    excerpt: 'Major institutional investors continue to pour capital into Bitcoin ETFs, with BlackRock\'s IBIT leading the charge. This unprecedented inflow signals a fundamental shift in institutional crypto adoption strategies.',
    category: 'crypto',
    publishedAt: '3 hours ago',
    readTime: '5 min',
    impact: 'high'
  },
  {
    id: '2',
    title: 'European Central Bank Considers Digital Euro Amid Rising Geopolitical Tensions',
    excerpt: 'The ECB is accelerating its digital euro timeline as geopolitical tensions with Russia and China intensify. The move aims to reduce dependency on the US dollar-dominated financial system.',
    category: 'geopolitical',
    publishedAt: '4 hours ago',
    readTime: '7 min',
    impact: 'high'
  },
  {
    id: '3',
    title: 'Global Liquidity Surge: Central Banks Inject $850B into Markets',
    excerpt: 'Coordinated central bank actions across major economies inject massive liquidity, creating arbitrage opportunities across asset classes. Our analysis identifies key sectors positioned for outsized gains.',
    category: 'liquidity',
    publishedAt: '6 hours ago',
    readTime: '6 min',
    impact: 'high'
  },
  {
    id: '4',
    title: 'Ethereum Layer 2 Solutions Show 340% TVL Growth Amid Scaling Wars',
    excerpt: 'Competition heats up among Ethereum Layer 2 solutions as Total Value Locked surges. Arbitrum and Optimism lead the race while new players emerge with innovative scaling approaches.',
    category: 'crypto',
    publishedAt: '8 hours ago',
    readTime: '4 min',
    impact: 'medium'
  },
  {
    id: '5',
    title: 'BRICS Nations Accelerate De-Dollarization Efforts with New Trade Settlement System',
    excerpt: 'Brazil, Russia, India, China, and South Africa unveil comprehensive trade settlement system bypassing the US dollar. The move could reshape global financial architecture and commodity pricing.',
    category: 'geopolitical',
    publishedAt: '10 hours ago',
    readTime: '8 min',
    impact: 'high'
  },
  {
    id: '6',
    title: 'Corporate Treasury Bitcoin Holdings Reach All-Time High of $15.2B',
    excerpt: 'MicroStrategy leads corporate Bitcoin adoption as treasury holdings across S&P 500 companies surge. CFOs cite inflation hedging and portfolio diversification as primary drivers.',
    category: 'crypto',
    publishedAt: '12 hours ago',
    readTime: '5 min',
    impact: 'medium'
  },
  {
    id: '7',
    title: 'Federal Reserve\'s Balance Sheet Reduction Impacts Cross-Asset Volatility',
    excerpt: 'Quantitative tightening accelerates as the Fed reduces its balance sheet by $95B monthly. Our models predict increased volatility across equities, bonds, and digital assets.',
    category: 'liquidity',
    publishedAt: '14 hours ago',
    readTime: '6 min',
    impact: 'high'
  },
  {
    id: '8',
    title: 'Middle East Tensions Drive Flight to Safe Haven Assets and Crypto',
    excerpt: 'Escalating tensions in the Middle East trigger risk-off sentiment, benefiting gold, US Treasuries, and surprisingly, Bitcoin as investors seek uncorrelated assets.',
    category: 'geopolitical',
    publishedAt: '16 hours ago',
    readTime: '7 min',
    impact: 'medium'
  },
  {
    id: '9',
    title: 'DeFi Protocol TVL Surpasses $100B Milestone Despite Regulatory Headwinds',
    excerpt: 'Decentralized Finance protocols achieve new TVL record while navigating complex regulatory landscape. Uniswap, Aave, and Compound lead innovation in permissionless finance.',
    category: 'crypto',
    publishedAt: '18 hours ago',
    readTime: '5 min',
    impact: 'medium'
  },
  {
    id: '10',
    title: 'Japan Intervenes in FX Markets as Yen Hits 34-Year Low Against Dollar',
    excerpt: 'Bank of Japan conducts surprise FX intervention as USD/JPY approaches 152. The move highlights growing concern over currency stability amid divergent monetary policies.',
    category: 'liquidity',
    publishedAt: '20 hours ago',
    readTime: '4 min',
    impact: 'high'
  }
];