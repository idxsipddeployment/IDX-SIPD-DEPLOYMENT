// Document detail page data constants

export interface InquiryLogRecord {
  id: string
  users: string
  log: string
  userLevel: number
  date: string
  time: string
}

// Dummy data for Inquiry Log
export const INQUIRY_LOG_RECORDS: InquiryLogRecord[] = [
  {
    id: '1',
    users: 'Dimas Adhikoro',
    log: 'Change Status to Contacted',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]
