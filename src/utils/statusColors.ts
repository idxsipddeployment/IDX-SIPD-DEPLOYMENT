export type StatusType = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple'

export interface StatusConfig {
  type: StatusType
  className: string
}

const STATUS_MAPPINGS: Record<string, StatusConfig> = {
  // Success states
  active: { type: 'success', className: 'badge-green' },
  approved: { type: 'success', className: 'badge-green' },
  paid: { type: 'success', className: 'badge-green' },
  'fully paid': { type: 'success', className: 'badge-green' },
  completed: { type: 'success', className: 'badge-green' },
  verified: { type: 'success', className: 'badge-green' },
  done: { type: 'success', className: 'badge-green' },
  licensee: { type: 'success', className: 'badge-green' },

  // Warning states
  'under review': { type: 'warning', className: 'badge-yellow' },
  pending: { type: 'warning', className: 'badge-yellow' },
  'partially paid': { type: 'warning', className: 'badge-yellow' },
  'in progress': { type: 'warning', className: 'badge-yellow' },
  waiting: { type: 'warning', className: 'badge-yellow' },
  'waiting approval': { type: 'warning', className: 'badge-yellow' },
  'waiting payment': { type: 'warning', className: 'badge-yellow' },
  'on progress': { type: 'warning', className: 'badge-yellow' },

  // Danger states
  rejected: { type: 'danger', className: 'badge-red' },
  reject: { type: 'danger', className: 'badge-red' },
  failed: { type: 'danger', className: 'badge-red' },
  expired: { type: 'danger', className: 'badge-red' },
  cancelled: { type: 'danger', className: 'badge-red' },
  overdue: { type: 'danger', className: 'badge-red' },
  deactive: { type: 'danger', className: 'badge-red' },
  declined: { type: 'danger', className: 'badge-red' },
  inactive: { type: 'danger', className: 'badge-red' },
  deactivate: { type: 'danger', className: 'badge-red' },
  cancel: { type: 'danger', className: 'badge-red' },
  'need approval': { type: 'danger', className: 'badge-red' },
  terminated: { type: 'danger', className: 'badge-red' },

  // Info states
  unpaid: { type: 'info', className: 'badge-blue' },
  processing: { type: 'info', className: 'badge-blue' },
  submitted: { type: 'info', className: 'badge-blue' },
  draft: { type: 'info', className: 'badge-blue' },
  'new record': { type: 'info', className: 'badge-blue' },

  // Neutral states
  disabled: { type: 'neutral', className: 'badge-grey' },
  archived: { type: 'neutral', className: 'badge-grey' },
  'non licensee': { type: 'neutral', className: 'badge-grey' },

  // Purple states
  suspended: { type: 'purple', className: 'badge-purple' },
}

export const getStatusConfig = (status: string): StatusConfig => {
  const normalizedStatus = status.toLowerCase().trim()
  return STATUS_MAPPINGS[normalizedStatus] || { type: 'neutral', className: 'badge-grey' }
}

export const getStatusClassName = (status: string): string => {
  return getStatusConfig(status).className
}

export const getStatusType = (status: string): StatusType => {
  return getStatusConfig(status).type
}
