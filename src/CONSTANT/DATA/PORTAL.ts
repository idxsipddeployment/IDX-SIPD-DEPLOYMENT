// Portal application constants and dummy data

export const PORTAL_MENUS = [
  {
    title: 'Portal Dashboard',
    link: '/portal',
  },
  {
    title: 'Registration Management',
    link: '/portal/registration',
  },
  // Portal specific menus akan ditambahkan sesuai kebutuhan
]

// Dummy data untuk development - akan diganti dengan API calls nanti
export const DUMMY_PORTAL_DATA = {
  applications: [
    {
      id: 1,
      applicantName: 'John Doe',
      applicationDate: '2024-01-15',
      status: 'Under Review',
      type: 'New Registration',
    },
    {
      id: 2,
      applicantName: 'Jane Smith',
      applicationDate: '2024-01-14',
      status: 'Approved',
      type: 'License Renewal',
    },
  ],
  stats: {
    totalApplications: 150,
    pendingReview: 25,
    approved: 100,
    rejected: 25,
  },
}

export const PORTAL_STATUS_COLORS = {
  'Under Review': 'bg-yellow-100 text-yellow-800',
  Approved: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
  Draft: 'bg-gray-100 text-gray-800',
}
