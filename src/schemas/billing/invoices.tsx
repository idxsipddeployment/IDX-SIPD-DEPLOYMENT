import { z } from 'zod'

// Invoice Log Schema
export const invoiceLogSchema = z.object({
  id: z.number(),
  no: z.number(),
  licenseeName: z.string(),
  log: z.string(),
  user: z.string(),
  userLevel: z.string(),
  date: z.string(),
  time: z.string(),
})

// Types
export type InvoiceLogData = z.infer<typeof invoiceLogSchema>

// Chart Data Schema
export const chartDataSchema = z.object({
  series: z.array(
    z.object({
      name: z.string(),
      data: z.array(z.number()),
    }),
  ),
  categories: z.array(z.string()),
})

export type ChartData = z.infer<typeof chartDataSchema>

// Stats Schema
export const statsSchema = z.object({
  totalInvoices: z.number(),
  totalValue: z.string(),
  pendingApproval: z.number(),
  approved: z.number(),
})

export type StatsData = z.infer<typeof statsSchema>

// Unmatched Invoice Schema
export const unmatchedInvoiceSchema = z.object({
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

export type UnmatchedInvoiceType = z.infer<typeof unmatchedInvoiceSchema>

// Matched Invoice Schema
export const matchedInvoiceSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  product: z.string(),
  billingPeriod: z.string(),
  amount: z.string(),
  billingDue: z.string(),
  matchStatus: z.string(),
  invoiceStatus: z.string(),
  invoiceSent: z.string(),
  createdDate: z.string(),
  createdTime: z.string(),
})

export type MatchedInvoiceType = z.infer<typeof matchedInvoiceSchema>
