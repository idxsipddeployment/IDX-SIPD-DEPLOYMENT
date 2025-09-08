import { useState } from 'react'
import Dashboard from '@/components/ui/layout/dashboard'
import InvoicesLayout from '@/components/features/billing/invoicesLayout'
import InvoiceStats from '@/components/features/billing/invoice-data/invoiceStats'
import AllInvoiceTable from '@/components/features/billing/invoice-data/allInvoiceTable'
import InvoiceLogTable from '@/components/features/billing/invoice-data/invoiceLogTable'
import { DUMMY_INVOICE_DATA, DUMMY_CHART_DATA, DUMMY_STATS } from '@/CONSTANT/DATA/INVOICES'

const Page = () => {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <InvoicesLayout>
      <div className='flex flex-col gap-6'>
        {/* Stats Cards */}
        <InvoiceStats data={DUMMY_STATS} isLoading={isLoading} />

        {/* All Invoice Tables */}
        <AllInvoiceTable isLoading={isLoading} />

        {/* Invoice Log Table */}
        <InvoiceLogTable data={DUMMY_INVOICE_DATA} isLoading={isLoading} />
      </div>
    </InvoicesLayout>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
