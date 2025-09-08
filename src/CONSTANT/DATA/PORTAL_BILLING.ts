// Portal Billing Data Constants

export interface PortalBillingRecord {
  id: string
  no: number
  billingPeriod: string
  amount: string
  billingDue: string
  paymentStatus: 'Paid' | 'Unpaid'
}

export interface PortalBillingDetail {
  id: string
  licenseeName: string
  billingPeriod: string
  inputDate: string
  inputTime: string
  products: PortalBillingProduct[]
  subtotal: string
  ppn: string
  total: string
}

export interface PortalBillingProduct {
  no: number
  product: string
  type: string
  price: string
  quantity: number
  totalPrice: string
}

export interface PortalBillingLog {
  id: string
  no: number
  user: string
  log: string
  userLevel: number
  date: string
  time: string
}

export interface SecurityDepositData {
  currentBalance: string
  minimumBalance: string
}

// Dummy Data
export const PORTAL_BILLING_RECORDS: PortalBillingRecord[] = [
  {
    id: '1',
    no: 1,
    billingPeriod: 'May 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Paid',
  },
  {
    id: '2',
    no: 2,
    billingPeriod: 'June 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Unpaid',
  },
  {
    id: '3',
    no: 3,
    billingPeriod: 'July 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Paid',
  },
  {
    id: '4',
    no: 4,
    billingPeriod: 'August 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Unpaid',
  },
  {
    id: '5',
    no: 5,
    billingPeriod: 'September 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Paid',
  },
  {
    id: '6',
    no: 6,
    billingPeriod: 'October 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Unpaid',
  },
  {
    id: '7',
    no: 7,
    billingPeriod: 'November 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Paid',
  },
  {
    id: '8',
    no: 8,
    billingPeriod: 'December 2025',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Unpaid',
  },
  {
    id: '9',
    no: 9,
    billingPeriod: 'January 2026',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Paid',
  },
  {
    id: '10',
    no: 10,
    billingPeriod: 'February 2026',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Unpaid',
  },
  {
    id: '11',
    no: 11,
    billingPeriod: 'March 2026',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Paid',
  },
  {
    id: '12',
    no: 12,
    billingPeriod: 'April 2026',
    amount: 'Rp 720.321.313',
    billingDue: '25 April 2025',
    paymentStatus: 'Unpaid',
  },
]

export const PORTAL_BILLING_DETAIL: PortalBillingDetail = {
  id: '1',
  licenseeName: 'PT Bank Central Asia TBK',
  billingPeriod: 'April 2025',
  inputDate: '09 August 2024',
  inputTime: '12:40:28',
  products: [
    {
      no: 1,
      product: 'IDX ITCH Total View',
      type: 'Subscription Billing',
      price: 'Rp 3.000.000',
      quantity: 1,
      totalPrice: 'Rp 3.000.000',
    },
    {
      no: 2,
      product: 'IDX ITCH Total View UoC',
      type: 'UoC Report Billing',
      price: 'Rp 3.000.000',
      quantity: 10,
      totalPrice: 'Rp 30.000.000',
    },
  ],
  subtotal: 'Rp 33.000.000',
  ppn: 'Rp 3.300.000',
  total: 'Rp 36.300.000',
}

export const PORTAL_BILLING_LOGS: PortalBillingLog[] = [
  {
    id: '1',
    no: 1,
    user: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    no: 2,
    user: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    no: 3,
    user: 'Henry Karli',
    log: 'Download Billing',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '4',
    no: 4,
    user: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]

export const SECURITY_DEPOSIT_DATA: SecurityDepositData = {
  currentBalance: 'IDR 7.320.031',
  minimumBalance: 'IDR 7.320.031',
}
