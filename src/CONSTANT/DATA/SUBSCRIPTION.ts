// Subscription detail page data constants

export interface AffiliateCompanyRecord {
  id: string
  companyName: string
  companyAddress: string
  companyEmailContact: string
  ownership: string
}

export interface SubscriptionBillingRecord {
  id: string
  invoiceNumber: string
  createdDate: string
  createdTime: string
  dueDate: string
  invoiceFiles: string
  status: string
}

export interface SubscriptionLogRecord {
  id: string
  users: string
  log: string
  userLevel: number
  date: string
  time: string
}

// Dummy data for Affiliate Company
export const AFFILIATE_COMPANY_RECORDS: AffiliateCompanyRecord[] = [
  {
    id: '1',
    companyName: 'PT Teknologi Komunikasi',
    companyAddress: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 40264',
    companyEmailContact: 'info@tech.co.id',
    ownership: '20%',
  },
  {
    id: '2',
    companyName: 'PT Teknologi Komunikasi',
    companyAddress: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 40264',
    companyEmailContact: 'info@tech.co.id',
    ownership: '20%',
  },
]

// Dummy data for Subscription Billing Log
export const SUBSCRIPTION_BILLING_RECORDS: SubscriptionBillingRecord[] = [
  {
    id: '1',
    invoiceNumber: 'INV - 0012 - IDX - 871201',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    dueDate: '17 August 2024',
    invoiceFiles: 'INV - 0012 - IDX - 871201.pdf',
    status: 'Done',
  },
  {
    id: '2',
    invoiceNumber: 'INV - 0012 - IDX - 871203',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    dueDate: '17 August 2024',
    invoiceFiles: 'INV - 0012 - IDX - 871203.pdf',
    status: 'Waiting Payment',
  },
]

// Dummy data for Subscription Log
export const SUBSCRIPTION_LOG_RECORDS: SubscriptionLogRecord[] = [
  {
    id: '1',
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    users: 'Henry Karli',
    log: 'Download Billing',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '4',
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]
