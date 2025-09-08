import { z } from 'zod'

// Security Deposit Schema
export const securityDepositSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  licenseeDomicile: z.string(),
  currentBalance: z.string(),
  outstandingAmount: z.string(),
  requiredBalance: z.string(),
  depositDate: z.string(),
  depositTime: z.string(),
  status: z.string(),
})

export type SecurityDepositType = z.infer<typeof securityDepositSchema>

// Security Deposit Log Schema
export const securityDepositLogSchema = z.object({
  id: z.number(),
  licenseeName: z.string(),
  log: z.string(),
  user: z.string(),
  userLevel: z.string(),
  date: z.string(),
  time: z.string(),
})

export type SecurityDepositLogType = z.infer<typeof securityDepositLogSchema>

// Security Deposit Detail Schema (untuk detail security deposit)
export const securityDepositDetailSchema = z.object({
  id: z.number(),
  status: z.string(),
  licenseeName: z.string(),
  licenseeDomicile: z.string(),
  currentBalance: z.string(),
  outstandingAmount: z.string(),
  requiredBalance: z.string(),
  depositDate: z.string(),
  depositTime: z.string(),
})

export type SecurityDepositDetailType = z.infer<typeof securityDepositDetailSchema>
