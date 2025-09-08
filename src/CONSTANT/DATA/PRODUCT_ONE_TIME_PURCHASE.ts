export const PRODUCT_ONE_TIME_PURCHASE_FILTERS = [
  {
    key: 'data-type',
    title: 'Data Type',
    options: [
      { label: 'Historical', value: 'historical' },
      { label: 'On Demand', value: 'on-demand' },
    ],
  },
]

// Portal One Time Purchase product cards
export const PORTAL_ONE_TIME_PURCHASE_CARDS = [
  {
    id: 1,
    name: 'IDX Equity & Derivative Log Data',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['Historical'],
    detailLink: '/portal/product/product-one-time-purchase/idx-equity-derivative-log',
  },
  {
    id: 2,
    name: 'IDX Equity & Derivative Log Data 20 April - 20 June 2025',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['On Demand'],
    detailLink: '/portal/product/product-one-time-purchase/idx-equity-derivative-log-period',
  },
  {
    id: 3,
    name: 'IDX ITCH Total View Historical',
    description:
      'Complete historical market data with comprehensive trading information from the Indonesia Stock Exchange.',
    tags: ['Historical'],
    detailLink: '/portal/product/product-one-time-purchase/idx-itch-total-view-historical',
  },
  {
    id: 4,
    name: 'IDX Bond Historical Data',
    description: 'Historical bond trading data with detailed price movements and trading volumes.',
    tags: ['Historical'],
    detailLink: '/portal/product/product-one-time-purchase/idx-bond-historical',
  },
  {
    id: 5,
    name: 'IDX Market Data Custom Period',
    description: 'Customizable market data for specific date ranges based on your requirements.',
    tags: ['On Demand'],
    detailLink: '/portal/product/product-one-time-purchase/idx-market-data-custom',
  },
  {
    id: 6,
    name: 'IDX Derivative Historical Analysis',
    description: 'Comprehensive derivative instruments historical data for backtesting and analysis.',
    tags: ['Historical'],
    detailLink: '/portal/product/product-one-time-purchase/idx-derivative-historical',
  },
]
