// Approval Data Constants

export interface ApprovalRecord {
  id: string
  ticketNumber: string
  approvalType: string
  period: string
  dataSource: string
  picIdx: string
  status: 'Approved' | 'On Progress' | 'New Record' | 'Cancel' | 'Waiting Approval' | 'Declined'
  submitDate: string
  submitTime: string
}

export interface HistoryLog {
  id: string
  approvalType: string
  log: string
  user: string
  date: string
  time: string
}

export interface InquiryLog {
  id: string
  user: string
  log: string
  userLevel: number
  date: string
  time: string
}

export interface ApprovalDetail {
  ticketNumber: string
  company: string
  approvalType: string
  picName: string
  position: string
  picPhoneNumber: string
  email: string
  period: string
  dataSource: string
  submitDate: string
  submitTime: string
  letterOfRequest?: string
  approvalApplicationForm?: string
  picIdx: string
  letterOfApprovalNumber: string
  letterOfApproval?: string
  approvedDate: string
  approvedTime: string
}

// Dummy Data
export const APPROVAL_RECORDS: ApprovalRecord[] = [
  {
    id: '1',
    ticketNumber: '#00125',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '2',
    ticketNumber: '#00126',
    approvalType: 'Data Display Collaboration',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: '-',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '3',
    ticketNumber: '#00127',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: '-',
    status: 'New Record',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '4',
    ticketNumber: '#00128',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '5',
    ticketNumber: '#00129',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '6',
    ticketNumber: '#00130',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '7',
    ticketNumber: '#00131',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Waiting Approval',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '8',
    ticketNumber: '#00132',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '9',
    ticketNumber: '#00133',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '10',
    ticketNumber: '#00134',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '11',
    ticketNumber: '#00135',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '12',
    ticketNumber: '#00136',
    approvalType: 'Data Display on Website',
    period: '1 Januari 2025 - 1 Januari 2026',
    dataSource: 'PT RTI Infokom',
    picIdx: 'Ananda Budi',
    status: 'Declined',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
]

export const HISTORY_LOGS: HistoryLog[] = [
  {
    id: '1',
    approvalType: 'Data Display on Website',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    approvalType: 'Data Display Collaboration',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    approvalType: 'Data Display on Website',
    log: 'Bulk Import',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '4',
    approvalType: 'Data Display on Website',
    log: 'Edit Product',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '5',
    approvalType: 'Data Display on Website',
    log: 'New Product',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
]

export const INQUIRY_LOGS: InquiryLog[] = [
  {
    id: '1',
    user: 'Dimas Adhikoro',
    log: 'Change Status to Contacted',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]

export const APPROVAL_FORM_OPTIONS = {
  approvalTypes: [
    { value: 'data-display-website', label: 'Data Display on Website' },
    { value: 'data-display-collaboration', label: 'Data Display Collaboration' },
    { value: 'data-export', label: 'Data Export' },
    { value: 'api-access', label: 'API Access' },
  ],
  dataSources: [
    { value: 'pt-rti-infokom', label: 'PT RTI Infokom' },
    { value: 'pt-idx', label: 'PT IDX' },
    { value: 'external-vendor', label: 'External Vendor' },
  ],
}

// Sample detail data
export const SAMPLE_APPROVAL_DETAIL: ApprovalDetail = {
  ticketNumber: '#0124',
  company: 'PT Bank Central Asia TBK',
  approvalType: 'Data Display on Website',
  picName: 'Edi Rahmadi',
  position: 'Kepala Divisi',
  picPhoneNumber: '+6281234567890',
  email: 'edi@bca.co.id',
  period: '1 Januari 2025 - 1 Januari 2026',
  dataSource: 'PT RTI Infokom',
  submitDate: '09 August 2024',
  submitTime: '12:40:28',
  letterOfRequest: 'AF approval.pdf',
  approvalApplicationForm: 'AF approval.pdf',
  picIdx: 'Ananda Budi',
  letterOfApprovalNumber: 'S-06972/BELLDT/09-2024',
  letterOfApproval: 'Letter of Approval.pdf',
  approvedDate: '12 August 2024',
  approvedTime: '12:40:28',
}
