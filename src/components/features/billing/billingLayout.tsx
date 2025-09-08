const BillingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex items-start gap-6'>
      <div className='flex flex-col gap-6 flex-1'>{children}</div>
    </div>
  )
}

export default BillingLayout
