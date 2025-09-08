// Document page data constants

export interface AllDocumentRecord {
  id: string
  documentName: string
  licenseeName: string
  type: string
  folder: string
  createdDate: string
  createdTime: string
  clmsStatus: string
  status: string
}

export interface UnderReviewRecord {
  id: string
  documentName: string
  licenseeName: string
  type: string
  notes: string
  status: string
}

export interface HistoryLogRecord {
  id: string
  documentName: string
  log: string
  user: string
  userLevel: number
  date: string
  time: string
}

// Dummy data for All Document
export const ALL_DOCUMENT_RECORDS: AllDocumentRecord[] = [
  {
    id: '1',
    documentName: 'KTP Elisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    clmsStatus: 'Not Send',
    status: 'Approved',
  },
  {
    id: '2',
    documentName: 'KTP Elisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Approval Document',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    clmsStatus: 'Delivered',
    status: 'Under Review',
  },
  {
    id: '3',
    documentName: 'KTP Elisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    folder: 'Personal Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    clmsStatus: 'Not Send',
    status: 'Active',
  },
  {
    id: '4',
    documentName: 'KTP Elisa.pdf',
    licenseeName: 'Stark Enterprise Pte Ltd',
    type: 'Agreement',
    folder: 'Constitutive Document',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    clmsStatus: 'Delivered',
    status: 'Reject',
  },
]

// Dummy data for Under Review
export const UNDER_REVIEW_RECORDS: UnderReviewRecord[] = [
  {
    id: '1',
    documentName: 'KTP Elisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Agreement',
    notes: 'Final Agreement',
    status: 'Under Review',
  },
  {
    id: '2',
    documentName: 'KTP Elisa.pdf',
    licenseeName: 'PT Bank Central Asia TBK',
    type: 'Approval Document',
    notes: 'Update document',
    status: 'Under Review',
  },
]

// Dummy data for History Log
export const HISTORY_LOG_RECORDS: HistoryLogRecord[] = [
  {
    id: '1',
    documentName: 'KTP Elisa.pdf',
    log: 'Update Document',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    documentName: 'KTP Elisa.pdf',
    log: 'Update Document',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    documentName: 'KTP Elisa.pdf',
    log: 'Update Document',
    user: 'Dimas Adhikoro',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]
