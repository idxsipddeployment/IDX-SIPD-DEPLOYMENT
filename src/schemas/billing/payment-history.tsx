import { z } from 'zod'

// Payment History Schema
export const paymentHistorySchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  billingPeriod: z.string(),
  amount: z.string(),
  createdDate: z.string(),
  createdTime: z.string(),
  billingDue: z.string(),
  paymentStatus: z.string(),
})

export type PaymentHistoryType = z.infer<typeof paymentHistorySchema>

// Payment Log Schema
export const paymentLogSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  log: z.string(),
  user: z.string(),
  userLevel: z.string(),
  date: z.string(),
  time: z.string(),
})

export type PaymentLogType = z.infer<typeof paymentLogSchema>

// Payment Detail Schema (untuk detail payment)
export const paymentDetailSchema = z.object({
  id: z.number(),
  status: z.string(),
  periodCycle: z.string(),
  year: z.string(),
  licenseeCode: z.string(),
  subscriptionDate: z.string(),
  subscriptionTime: z.string(),
  paymentDate: z.string(),
  paymentTime: z.string(),
  items: z.array(
    z.object({
      no: z.number(),
      productClassification: z.string(),
      product: z.string(),
      type: z.string(),
      price: z.string(),
      quantity: z.number(),
      totalPrice: z.string(),
    }),
  ),
  subtotal: z.string(),
  ppn: z.string(),
  total: z.string(),
})

export type PaymentDetailType = z.infer<typeof paymentDetailSchema>
