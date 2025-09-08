// PIC detail page data constants

export interface PicLogRecord {
  id: string
  users: string
  log: string
  userLevel: number
  date: string
  time: string
}

// Dummy data for PIC Log
export const PIC_LOG_RECORDS: PicLogRecord[] = [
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
