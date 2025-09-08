import { z } from 'zod'
import { NumberSchema } from './shared'

const errorMessages = {
  name: 'Name is required',
  email: 'Email is required',
  age: 'Age is required',
  gender: 'Gender is required',
  address: 'Address is required',
  invalid_email: 'Invalid email',
  password: 'Password is required',
  password_confirmation: 'Confirm password is required',
  passwords_must_match: 'Password and confirm password must be the same.',
  birth_date: 'Birthday is required',
  framework: 'Framework is required',
  language: 'Language is required',
  avatar: 'Avatar is required',
  description: 'Description is required',
}

const User = z
  .object({
    active: z.boolean().optional(),
    name: z.string().min(1, errorMessages.name),
    email: z.string().min(1, errorMessages.email).email(errorMessages.invalid_email),
    address: z.string().min(1, errorMessages.address),
    gender: z.string().min(1, errorMessages.gender),
    age: NumberSchema(errorMessages.age),
    platform: z.array(z.string()).optional(),
    password: z.string().min(1, errorMessages.password),
    password_confirmation: z.string().min(1, errorMessages.password_confirmation),
    framework: z.string().min(1, errorMessages.framework),
    birth_date: z
      .date({ message: errorMessages.birth_date })
      .or(z.string().min(1, { message: errorMessages.birth_date })),
    language: z.array(z.string()).min(1, errorMessages.language),
    avatar: z.any().refine((val) => !!val, errorMessages.avatar),
    description: z.string().min(1, errorMessages.description),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: errorMessages.passwords_must_match,
    path: ['password_confirmation'],
  })

const TableUser = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  age: z.number(),
  visits: z.number(),
  progress: z.number(),
  created_date: z.string(),
  status: z.string(),
})

type User = z.infer<typeof User>
type TableUser = z.infer<typeof TableUser>

export { User, TableUser }
