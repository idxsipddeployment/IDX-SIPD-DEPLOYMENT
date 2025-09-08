// Inquiry Data Constants

export interface InquiryRecord {
  id: string
  ticketNumber: string
  inquiryType: 'Administrative' | 'Technical'
  picIdx: string
  status: 'Approved' | 'On Progress' | 'New Record' | 'Cancel' | 'Waiting Approval' | 'Declined' | 'Completed'
  submitDate: string
  submitTime: string
}

export interface InquiryDetail {
  ticketNumber: string
  name: string
  company: string
  domicile: string
  domicileCountry?: string
  email: string
  messages: string
  picIdx: string
  submitDate: string
  submitTime: string
  completeDate: string
  completeTime: string
}

export interface InquiryHistoryLog {
  id: string
  inquiryType: string
  log: string
  user: string
  date: string
  time: string
}

export interface ContactLog {
  id: string
  user: string
  log: string
  userLevel: number
  date: string
  time: string
}

// Dummy Data
export const INQUIRY_RECORDS: InquiryRecord[] = [
  {
    id: '1',
    ticketNumber: '#00125',
    inquiryType: 'Administrative',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '2',
    ticketNumber: '#00126',
    inquiryType: 'Technical',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '3',
    ticketNumber: '#00127',
    inquiryType: 'Administrative',
    picIdx: '-',
    status: 'New Record',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '4',
    ticketNumber: '#00128',
    inquiryType: 'Technical',
    picIdx: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '5',
    ticketNumber: '#00129',
    inquiryType: 'Administrative',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '6',
    ticketNumber: '#00130',
    inquiryType: 'Technical',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '7',
    ticketNumber: '#00131',
    inquiryType: 'Administrative',
    picIdx: 'Dimas Adhikoro',
    status: 'Waiting Approval',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '8',
    ticketNumber: '#00132',
    inquiryType: 'Technical',
    picIdx: 'Ananda Budi',
    status: 'Cancel',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '9',
    ticketNumber: '#00133',
    inquiryType: 'Administrative',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '10',
    ticketNumber: '#00134',
    inquiryType: 'Technical',
    picIdx: 'Ananda Budi',
    status: 'On Progress',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '11',
    ticketNumber: '#00135',
    inquiryType: 'Administrative',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
  {
    id: '12',
    ticketNumber: '#00136',
    inquiryType: 'Technical',
    picIdx: 'Ananda Budi',
    status: 'Declined',
    submitDate: '09 August 2024',
    submitTime: '12:40:28',
  },
]

export const INQUIRY_HISTORY_LOGS: InquiryHistoryLog[] = [
  {
    id: '1',
    inquiryType: 'Administrative',
    log: 'New Inquiry',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '2',
    inquiryType: 'Technical',
    log: 'Update Status',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '3',
    inquiryType: 'Administrative',
    log: 'Resolved Inquiry',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '4',
    inquiryType: 'Technical',
    log: 'Contact Customer',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: '5',
    inquiryType: 'Administrative',
    log: 'Follow Up',
    user: 'Dimas Adhikoro',
    date: '09 August 2024',
    time: '12:40:28',
  },
]

export const CONTACT_LOGS: ContactLog[] = [
  {
    id: '1',
    user: 'Dimas Adhikoro',
    log: 'Change Status to Contacted',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]

export const INQUIRY_FORM_OPTIONS = {
  inquiryTypes: [
    { value: 'administrative', label: 'Administrative' },
    { value: 'technical', label: 'Technical' },
    { value: 'billing', label: 'Billing' },
    { value: 'support', label: 'Support' },
  ],
  domicileOptions: [
    { value: 'local', label: 'Local' },
    { value: 'foreign', label: 'Foreign' },
  ],
}

// Sample detail data
export const SAMPLE_INQUIRY_DETAIL: InquiryDetail = {
  ticketNumber: '#0124',
  name: 'Edi Rahmadi',
  company: 'PT Bank Central Asia TBK',
  domicile: 'Foreign',
  domicileCountry: 'Germany',
  email: 'edi@bca.co.id',
  messages: 'I want to subscribe IDX Data License',
  picIdx: 'Dimas Adhikoro',
  submitDate: '09 August 2024',
  submitTime: '12:40:28',
  completeDate: '12 August 2024',
  completeTime: '10:20:12',
}
