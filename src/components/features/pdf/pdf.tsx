import { Document, PDFViewer } from '@react-pdf/renderer'

import ProductMarketDataPdf from './files/productMarketDataPdf'
import UpdateNonProductPdf from './files/updateNonProductPdf'
import TerminatePdf from './files/terminatePdf'
import OneTimePurchasePdf from './files/oneTimePurchasePdf'
import ApprovalRecordPdf from './files/approvalRecordPdf'
import QuotationPdf from './files/quotationPdf'

import Setup from './setup'

const PDF_DATA: any = {
  'product-market-data': <ProductMarketDataPdf />,
  'update-non-product': <UpdateNonProductPdf />,
  terminate: <TerminatePdf />,
  'one-time-purchase': <OneTimePurchasePdf />,
  'approval-record': <ApprovalRecordPdf />,
  quotation: <QuotationPdf />,
}

const Pdf = ({ id }: { id: string }) => {
  return (
    <Setup>
      <PDFViewer width='100%' height='100%'>
        <Document>{PDF_DATA[id]}</Document>
      </PDFViewer>
    </Setup>
  )
}

export default Pdf
