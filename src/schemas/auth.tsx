import { z } from 'zod'
import { ERROR_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/ERROR_PLACEHOLDER'

const Login = z.object({
  email: z.string().min(1, ERROR_PLACEHOLDER.EMAIL_REQUIRED).email(ERROR_PLACEHOLDER.EMAIL_INVALID),
  password: z.string().min(1, ERROR_PLACEHOLDER.PASSWORD_REQUIRED),
  keep_login: z.array(z.string()).optional(),
})

const Register = z
  .object({
    full_name: z.string().min(1, ERROR_PLACEHOLDER.FULL_NAME_REQUIRED),
    email: z.string().min(1, ERROR_PLACEHOLDER.EMAIL_REQUIRED).email(ERROR_PLACEHOLDER.EMAIL_INVALID),
    password: z.string().min(1, ERROR_PLACEHOLDER.PASSWORD_REQUIRED),
    confirm_password: z.string().min(1, ERROR_PLACEHOLDER.CONFIRM_PASSWORD_REQUIRED),
  })
  .refine((data) => data.confirm_password === data.password, {
    message: ERROR_PLACEHOLDER.PASSWORD_MUST_MATCH,
    path: ['confirm_password'],
  })

const ForgotPassword = Login.pick({ email: true })

const ChangePassword = z
  .object({
    confirm_password: z.string().min(1, ERROR_PLACEHOLDER.CONFIRM_PASSWORD_REQUIRED),
    new_password: z.string().min(1, ERROR_PLACEHOLDER.NEW_PASSWORD_REQUIRED),
  })
  .refine((data) => data.confirm_password === data.new_password, {
    message: ERROR_PLACEHOLDER.PASSWORD_MUST_MATCH,
    path: ['confirm_password'],
  })

const Profile = z.object({
  id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string(),
  position: z.string(),
})

type Login = z.infer<typeof Login>
type Register = z.infer<typeof Register>
type ForgotPassword = z.infer<typeof ForgotPassword>
type ChangePassword = z.infer<typeof ChangePassword>
type Profile = z.infer<typeof Profile>

export { Login, Register, ForgotPassword, ChangePassword, Profile }
