// Product Index License Filter Data
export const PRODUCT_INDEX_LICENSE_FILTERS = [
  {
    title: 'Index License Type',
    key: 'indexLicenseType',
    options: [
      { value: 'idx', label: 'IDX' },
      { value: 'partnership', label: 'Partnership' },
    ],
  },
]

// Portal Product Index License Cards
export const PORTAL_PRODUCT_INDEX_LICENSE_CARDS = [
  {
    id: 1,
    name: 'Sri Kehati',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['IDX Index License', 'Partnership'],
    detailLink: '/portal/product/product-index-license/sri-kehati',
  },
  {
    id: 2,
    name: 'IDX30',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['IDX Index License', 'IDX'],
    detailLink: '/portal/product/product-index-license/idx30',
  },
  {
    id: 3,
    name: 'LQ45',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['IDX Index License', 'IDX'],
    detailLink: '/portal/product/product-index-license/lq45',
  },
  {
    id: 4,
    name: 'KOMPAS100',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['IDX Index License', 'Partnership'],
    detailLink: '/portal/product/product-index-license/kompas100',
  },
  {
    id: 5,
    name: 'JII',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['IDX Index License', 'IDX'],
    detailLink: '/portal/product/product-index-license/jii',
  },
  {
    id: 6,
    name: 'BISNIS-27',
    description:
      'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
    tags: ['IDX Index License', 'Partnership'],
    detailLink: '/portal/product/product-index-license/bisnis27',
  },
]

// Product Index License Detail Data
export const PRODUCT_INDEX_LICENSE_DETAIL_DATA = {
  id: 1,
  name: 'Sri Kehati',
  description:
    'An index that measures the stock price performance of 25 listed companies, selected by KEHATI Foundation, that have good performance in encouraging sustainable businesses, as well as having an awareness of the environment, social, and good corporate governance or called Sustainable and Responsible Investment (SRI). SRI-KEHATI is a jointly developed index with the Indonesian Biodiversity Foundation (KEHATI Foundation).',
  tags: ['IDX Index License', 'Partnership'],
  suitableFor: ['Investment Managers', 'Fund Managers', 'Financial Institutions', 'Data Vendors', 'Research Houses'],
  pricing: {
    localCompany: {
      activeFund: 'IDR 44.000.000',
      assetUnderManagementFee: [
        {
          range: '<Rp100 Miliar',
          fee: '1.5 bps x (Nilai Rata-rata AUM)',
        },
        {
          range: 'Rp100 Miliar - Rp250 Miliar',
          fee: '1 bps x (Nilai Rata-rata AUM)',
        },
        {
          range: '>Rp250 Miliar',
          fee: '0.5 bps x (Nilai Rata-rata AUM)',
        },
      ],
      minimumMaximum: 'Minimum Rp12,500,000 and maximum Rp100,000,000',
    },
  },
}

// Product Index License Subscription Form Data
export const PRODUCT_INDEX_LICENSE_SUBSCRIPTION_FORM_DATA = {
  indexLicenseTypes: [
    { value: 'rd', label: 'RD' },
    { value: 'etf', label: 'ETF' },
  ],
  productNames: {
    rd: [
      { value: 'sri-kehati-rd', label: 'Sri Kehati RD' },
      { value: 'idx30-rd', label: 'IDX30 RD' },
      { value: 'lq45-rd', label: 'LQ45 RD' },
    ],
    etf: [
      { value: 'sri-kehati-etf', label: 'Sri Kehati ETF' },
      { value: 'idx30-etf', label: 'IDX30 ETF' },
      { value: 'lq45-etf', label: 'LQ45 ETF' },
    ],
  },
}
