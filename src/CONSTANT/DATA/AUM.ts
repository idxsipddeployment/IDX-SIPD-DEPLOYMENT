// Assets Under Management Data Constants

export interface AUMRecord {
  id: string
  indexName: string
  billingPeriod: string
  amount: string
  inputDate: string
  inputTime: string
  status: 'Need Report' | 'Waiting Approval' | 'Approved'
}

export interface AUMDetail {
  id: string
  indexName: string
  period: string
  inputDate: string
  inputTime: string
  products: AUMProduct[]
  subtotal: string
  tax: string
  total: string
}

export interface AUMProduct {
  fundName: string
  indexClassification: string
  currency: string
  aum: string
  tier: number
  bps: number
  price: string
  totalPrice: string
}

export interface AUMLog {
  id: string
  users: string
  log: string
  userLevel: number
  date: string
  time: string
}

export interface AUMFormData {
  indexName: string
  periodMonth: string
  periodYear: string
  funds: {
    fundClassB: {
      indexClassification: string
      aum: number
    }
    liquidflexFund: {
      indexClassification: string
      aum: number
    }
  }
}

// Dummy Data
export const AUM_RECORDS: AUMRecord[] = [
  {
    id: '1',
    indexName: 'IDX LQ45',
    billingPeriod: 'April 2025',
    amount: '-',
    inputDate: '',
    inputTime: '',
    status: 'Need Report',
  },
  {
    id: '2',
    indexName: 'IHSG',
    billingPeriod: 'April 2025',
    amount: 'Rp 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Waiting Approval',
  },
  {
    id: '3',
    indexName: 'Sri Kehati',
    billingPeriod: 'April 2025',
    amount: 'Rp 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
  },
  {
    id: '4',
    indexName: 'IHSG',
    billingPeriod: 'April 2025',
    amount: 'Rp 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
  },
]

export const AUM_DETAIL: AUMDetail = {
  id: '1',
  indexName: 'IHSG',
  period: 'March 2025',
  inputDate: '27 March 2025',
  inputTime: '12:40:28',
  products: [
    {
      fundName: 'ETF',
      indexClassification: 'ETF',
      currency: 'IDR',
      aum: 'IDR 12.000.000.000',
      tier: 1,
      bps: 1.5,
      price: 'IDR 18.000.000',
      totalPrice: 'IDR 18.000.000',
    },
    {
      fundName: 'RD',
      indexClassification: 'RD',
      currency: 'IDR',
      aum: 'IDR 12.000.000.000',
      tier: 1,
      bps: 1.5,
      price: 'IDR 8.000.000',
      totalPrice: 'IDR 12.500.000',
    },
  ],
  subtotal: 'IDR 30.500.000',
  tax: 'IDR 3.050.000',
  total: 'IDR 33.550.000',
}

export const AUM_LOGS: AUMLog[] = [
  {
    id: '1',
    users: 'Dimas Adhikoro',
    log: 'New Product',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    users: 'Dimas Adhikoro',
    log: 'Edit Product',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    users: 'Dimas Adhikoro',
    log: 'Bulk Import',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '4',
    users: 'Dimas Adhikoro',
    log: 'Edit Product',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]

export const AUM_FORM_OPTIONS = {
  indexNames: [
    { label: 'IDX LQ45', value: 'idx-lq45' },
    { label: 'IHSG', value: 'ihsg' },
    { label: 'Sri Kehati', value: 'sri-kehati' },
  ],
  periods: [
    { label: 'January', value: 'january' },
    { label: 'February', value: 'february' },
    { label: 'March', value: 'march' },
    { label: 'April', value: 'april' },
    { label: 'May', value: 'may' },
    { label: 'June', value: 'june' },
    { label: 'July', value: 'july' },
    { label: 'August', value: 'august' },
    { label: 'September', value: 'september' },
    { label: 'October', value: 'october' },
    { label: 'November', value: 'november' },
    { label: 'December', value: 'december' },
  ],
  years: [
    { label: '2024', value: '2024' },
    { label: '2025', value: '2025' },
    { label: '2026', value: '2026' },
  ],
  indexClassifications: [
    { label: 'RD', value: 'rd' },
    { label: 'ETF', value: 'etf' },
  ],
  currencies: [
    { label: 'IDR', value: 'idr' },
    { label: 'USD', value: 'usd' },
  ],
}
