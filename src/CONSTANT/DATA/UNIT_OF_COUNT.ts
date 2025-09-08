// Unit of Count Data Constants

export interface UnitOfCountRecord {
  id: string
  licenseeName: string
  type: string
  marketCategory: string
  billingPeriod: string
  amount: string
  inputDate: string
  inputTime: string
  status: 'Need Report' | 'Waiting Approval' | 'Approved'
}

export interface UnitOfCountDetail {
  id: string
  type: string
  marketCategory: string
  period: string
  inputDate: string
  inputTime: string
  products: UnitOfCountProduct[]
  subtotal: string
  tax: string
  total: string
}

export interface UnitOfCountProduct {
  productCategory: string
  type: string
  price: string
  quantity: number
  totalPrice: string
}

export interface UnitOfCountLog {
  id: string
  users: string
  log: string
  userLevel: number
  date: string
  time: string
}

export interface UnitOfCountFormData {
  type: string
  marketCategory: string
  period: string
  typeAUser: number
  typeBUser: number
  publicDisplayUoC: number
}

// Dummy Data
export const UNIT_OF_COUNT_RECORDS: UnitOfCountRecord[] = [
  {
    id: '1',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'April 2025',
    amount: '-',
    inputDate: '',
    inputTime: '',
    status: 'Need Report',
  },
  {
    id: '2',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'March 2025',
    amount: 'Rp 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Waiting Approval',
  },
  {
    id: '3',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'UoC',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'Feb 2025',
    amount: 'Rp 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
  },
  {
    id: '4',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'UoC SID',
    marketCategory: 'Equity/Derivative',
    billingPeriod: 'Jan 2025',
    amount: 'Rp 720.321.313',
    inputDate: '09 August 2024',
    inputTime: '12:40:28',
    status: 'Approved',
  },
]

export const UNIT_OF_COUNT_DETAIL: UnitOfCountDetail = {
  id: '1',
  type: 'Unit of Count',
  marketCategory: 'Equity/Derivative',
  period: 'March 2025',
  inputDate: '09 August 2024',
  inputTime: '12:40:28',
  products: [
    {
      productCategory: 'Equity',
      type: 'Type A',
      price: 'Rp 3.000.000',
      quantity: 10,
      totalPrice: 'Rp 30.000.000',
    },
    {
      productCategory: 'Equity',
      type: 'Type B',
      price: 'Rp 3.000.000',
      quantity: 10,
      totalPrice: 'Rp 30.000.000',
    },
  ],
  subtotal: 'Rp 33.000.000',
  tax: 'Rp 3.300.000',
  total: 'Rp 36.300.000',
}

export const UNIT_OF_COUNT_LOGS: UnitOfCountLog[] = [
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

export const UNIT_OF_COUNT_FORM_OPTIONS = {
  types: [
    { label: 'Unit of Count', value: 'unit-of-count' },
    { label: 'UoC SID', value: 'uoc-sid' },
  ],
  marketCategories: [
    { label: 'Equity/Derivative', value: 'equity-derivative' },
    { label: 'Bonds', value: 'bonds' },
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
  publicDisplayUoC: [
    { label: '100', value: '100' },
    { label: '500', value: '500' },
    { label: '1000', value: '1000' },
    { label: '2000', value: '2000' },
    { label: '5000', value: '5000' },
  ],
}
