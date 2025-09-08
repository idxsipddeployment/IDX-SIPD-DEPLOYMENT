import { z } from 'zod'

export const NewInvoiceSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  product: z.string(),
  billingPeriod: z.string(),
  amount: z.string(),
  billingDue: z.string(),
  status: z.string(),
  createdDate: z.string(),
  createdTime: z.string(),
})

export const ApprovedInvoiceSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  product: z.string(),
  billingPeriod: z.string(),
  amount: z.string(),
  billingDue: z.string(),
  status: z.string(),
  approvedDate: z.string(),
  approvedTime: z.string(),
})

export const HistoryLogSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  log: z.string(),
  user: z.string(),
  userLevel: z.number(),
  date: z.string(),
  time: z.string(),
})

export type NewInvoiceType = z.infer<typeof NewInvoiceSchema>
export type ApprovedInvoiceType = z.infer<typeof ApprovedInvoiceSchema>
export type HistoryLogType = z.infer<typeof HistoryLogSchema>
