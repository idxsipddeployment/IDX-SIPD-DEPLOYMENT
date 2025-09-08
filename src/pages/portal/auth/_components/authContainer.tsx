interface AuthContainerProps {
  readonly children: React.ReactNode
}

const AuthContainer = ({ children }: AuthContainerProps) => {
  return <div className='w-screen h-screen flex items-center justify-center p-4 md:p-8 bg-greyscale-2'>{children}</div>
}

export default AuthContainer
