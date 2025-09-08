// Profile page data constants

export interface PersonInChargeRecord {
  id: string
  picName: string
  picPosition: string
  picType: string
  email: string
  mobileNumber: string
}

export interface AddressRecord {
  id: string
  invoiceName: string
  invoiceAddress: string
  invoiceZipCode: string
  officeNumber: string
  mobileNumber: string
}

export interface SubscriptionRecord {
  id: string
  licenseeCode: string
  productClassification: string
  product: string
  connectionType: string
  subscriptionConnection: string
  status: string
  subscriptionDate: string
}

export interface PurchaseRecord {
  id: string
  productName: string
  productType: string
  idrPrice: string
  usdPrice: string
  purchaseDate: string
}

export interface ApprovalRecord {
  id: string
  approvalRequest: string
  status: string
  approvalDate: string
}

export interface DocumentRecord {
  id: string
  documentName: string
  documentType: string
  files: string
  createdDate: string
  createdTime: string
  status: string
}

export interface ApplicationFormRecord {
  id: string
  applicationFormName: string
  files: string
  createdDate: string
  createdTime: string
  status: string
}

export interface LicenseeLogRecord {
  id: string
  users: string
  log: string
  date: string
  time: string
}

export interface ReviewLogRecord {
  id: string
  approval: string
  version: string
  notes: string
  status: string
}

// Dummy data for Person in Charge Information
export const PERSON_IN_CHARGE_RECORDS: PersonInChargeRecord[] = [
  {
    id: '1',
    picName: 'Elly Natalia',
    picPosition: '-',
    picType: 'Main PIC (Coordinator)',
    email: 'elly@bca.co.id',
    mobileNumber: '081248120123',
  },
  {
    id: '2',
    picName: 'Henry Karli',
    picPosition: '-',
    picType: 'Billing',
    email: 'henry@bca.co.id',
    mobileNumber: '081248120123',
  },
]

// Dummy data for Address Information
export const ADDRESS_RECORDS: AddressRecord[] = [
  {
    id: '1',
    invoiceName: 'BCA Market',
    invoiceAddress: 'Komp. Perkantoran Landmar Pluit Tower A8 Lt. 6 - Biro Kustodian',
    invoiceZipCode: '14450',
    officeNumber: 'info@bca.co.id',
    mobileNumber: '081248120123',
  },
  {
    id: '2',
    invoiceName: 'BCA Market',
    invoiceAddress: 'Komp. Perkantoran Landmar Pluit Tower A8 Lt. 6 - Biro Kustodian',
    invoiceZipCode: '14450',
    officeNumber: 'info@bca.co.id',
    mobileNumber: '081248120123',
  },
]

// Dummy data for Subscription Information
export const SUBSCRIPTION_RECORDS: SubscriptionRecord[] = [
  {
    id: '1',
    licenseeCode: 'VL0234',
    productClassification: 'IDX Market Data',
    product: 'IDX Equity EoD',
    connectionType: 'Direct',
    subscriptionConnection: 'Main',
    status: 'Active',
    subscriptionDate: '09 August 2024 12:41:28',
  },
  {
    id: '2',
    licenseeCode: 'VL0234',
    productClassification: 'IDX Index License',
    product: 'IDX Equity EoD',
    connectionType: 'Direct',
    subscriptionConnection: 'Additional',
    status: 'Inactive',
    subscriptionDate: '09 August 2024 12:41:28',
  },
]

// Dummy data for Purchase Information
export const PURCHASE_RECORDS: PurchaseRecord[] = [
  {
    id: '1',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    productType: 'Historical',
    idrPrice: '1,956,830.00',
    usdPrice: '2.00',
    purchaseDate: '09 August 2024 12:41:28',
  },
  {
    id: '2',
    productName: 'IDX Derivative EoD',
    productType: 'On Demand',
    idrPrice: '25,000,000.00',
    usdPrice: '1,500',
    purchaseDate: '09 August 2024 12:41:28',
  },
]

// Dummy data for Approval Record Information
export const APPROVAL_RECORDS_PROFILE: ApprovalRecord[] = [
  {
    id: '1',
    approvalRequest: 'Show Stock Code BBCA on Website',
    status: 'Active',
    approvalDate: '09 August 2024 12:41:28',
  },
  {
    id: '2',
    approvalRequest: 'Collaboration with Sri Kehati for creating new partnership',
    status: 'Inactive',
    approvalDate: '09 August 2024 12:41:28',
  },
]

// Dummy data for Document Information
export const DOCUMENT_RECORDS: DocumentRecord[] = [
  {
    id: '1',
    documentName: 'Terms of Use IDX Market Data Log',
    documentType: 'Constitutive Document',
    files: 'Terms of Use IDX Market Data Log...',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: '2',
    documentName: 'Terms of Use IDX Market Data Log',
    documentType: 'Administration Document',
    files: 'Terms of Use IDX Market Data Log...',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
]

// Dummy data for Application Form Information
export const APPLICATION_FORM_RECORDS: ApplicationFormRecord[] = [
  {
    id: '1',
    applicationFormName: 'Terms of Use IDX Market Data Log',
    files: 'Terms of Use IDX Market Data Log.pdf',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Active',
  },
  {
    id: '2',
    applicationFormName: 'Terms of Use IDX Market Data Log',
    files: 'Terms of Use IDX Market Data Log.pdf',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    status: 'Deactive',
  },
]

// Dummy data for Licensee Log
export const LICENSEE_LOG_RECORDS: LicenseeLogRecord[] = [
  {
    id: '1',
    users: 'Elly Natalia',
    log: 'Subscribe New Product',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    users: 'Henry Karli',
    log: 'Download Billing',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '4',
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    date: '09 August 2024',
    time: '12:40:28',
  },
]

// Dummy data for Review Log
export const REVIEW_LOG_RECORDS: ReviewLogRecord[] = [
  {
    id: '1',
    approval: 'Lulu Meutia',
    version: 'V.02',
    notes: 'New Licensee',
    status: 'Under Review',
  },
  {
    id: '2',
    approval: 'Lulu Meutia',
    version: 'V.01',
    notes: 'New Licensee',
    status: 'Under Review',
  },
]
