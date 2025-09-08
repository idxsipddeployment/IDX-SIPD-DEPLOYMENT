import { z } from 'zod'

export const UsagePurpose = z.object({
  id: z.number(),
  usagePurposeName: z.string(),
  createdDate: z.string(),
  createdTime: z.string(),
  status: z.string(),
})

export const UnderReview = z.object({
  id: z.number(),
  approval: z.string(),
  version: z.string(),
  usagePurposeName: z.string(),
  notes: z.string(),
  status: z.string(),
})

export type UsagePurpose = z.infer<typeof UsagePurpose>
export type UnderReview = z.infer<typeof UnderReview>
