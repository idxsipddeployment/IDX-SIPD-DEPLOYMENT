import { View } from '@react-pdf/renderer'
import { Layout } from '../components/layout'
import SectionHeader from '../components/sectionHeader'
import Table from '../components/table'
import Container from '../components/container'
import Text from '../components/text'

const DATA = {
  subject: {
    no: 'SP-00013/BEL/HKM/01-2025',
    date: '15 April 2025',
    name: 'Rony Gunawan',
    email: 'rony.gunawan@gmail.com',
    phone: '021-23588658',
    address: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
  },
  product_summary: {
    columns: [
      { label: 'Nama Produk', sublabel: 'Product Name' },
      { label: 'Penyedia Koneksi', sublabel: 'Connection Source' },
      { label: 'Kategori Koneksi', sublabel: 'Connection Category' },
      { label: 'Harga Produk/bulan', sublabel: 'Price / Product / Monthly' },
      { label: 'Kuantitas Produk', sublabel: 'Product Quantity' },
      { label: 'Harga Total', sublabel: 'Total Price' },
    ],
    data: [
      [
        'IDX Equity Real Time 5 Level Market Depth',
        'Direct: NSP\nIndirect: Data Vendor',
        'Main',
        'IDR 12.000.000',
        '12',
        'IDR 96.000.000',
      ],
      [
        'IDX Equity Real Time 5 Level Market Depth',
        'Direct: NSP\nIndirect: Data Vendor',
        'Main',
        'IDR 12.000.000',
        '12',
        'IDR 96.000.000',
      ],
      [
        'IDX Equity Real Time 5 Level Market Depth',
        'Direct: NSP\nIndirect: Data Vendor',
        'Main',
        'IDR 12.000.000',
        '12',
        'IDR 96.000.000',
      ],
    ],
    subtotal: 'IDR 288.000.000',
    discount: 'IDR 28.800.000',
    ppn: 'IDR 31.824.000',
    total: 'IDR 288.000.000',
  },
  terms: [
    {
      id: 1,
      text: 'Penawaran harga ini berlaku selama 10 hari sejak tanggal diterbitkan, kecuali dinyatakan lain.',
      text_eng: 'This quotation is valid for 10 days from the date of issue unless otherwise stated.',
    },
    {
      id: 2,
      text: 'Penawaran ini hanya mencakup produk/jasa yang disebutkan secara spesifik. Permintaan tambahan atau perubahan akan dikenakan biaya tambahan.',
      text_eng:
        'This quotation covers only the services/products explicitly stated. Any additional work or changes requested may incur extra charges.',
    },
    {
      id: 3,
      text: 'Penawaran ini dihitung secara otomatis melalui sistem kami berdasarkan informasi yang terdapat saat itu. Kesalahan teknis yang terjadi diluar kendali sewaktu-waktu.',
      text_eng:
        'This quotation is generated automatically by our system based on the information available at the time. Any technical errors may be corrected at any time.',
    },
  ],
  help: {
    phone: '021-23588658',
    email: 'idxdata@idx.co.id',
  },
}

const QuotationPdf = () => {
  return (
    <Layout>
      <View
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}
      >
        <View style={{ flexDirection: 'column', flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 4 }}>
            <View style={{ width: 48, flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
              <Text type='normal' style={{ fontSize: 10, color: '#667085', flex: 1 }}>
                Date
              </Text>
              <Text type='normal' style={{ fontSize: 10, color: '#667085' }}>
                :
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text type='normal' style={{ fontSize: 10, color: '#101828' }}>
                {DATA.subject.date}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
            <View style={{ width: 48, flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
              <Text type='normal' style={{ fontSize: 10, color: '#667085', flex: 1 }}>
                <Text type='normal' style={{ fontSize: 10, color: '#667085', flex: 1 }}>
                  No.
                </Text>
              </Text>
              <Text type='normal' style={{ fontSize: 10, color: '#667085' }}>
                :
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text type='normal' style={{ fontSize: 10, color: '#101828' }}>
                {DATA.subject.no}
              </Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right', flex: 1 }}>
          <Text type='normal' style={{ fontWeight: 500, fontSize: 12, color: '#101828', marginBottom: 2 }}>
            {DATA.subject.name}
          </Text>
          <Text type='normal' style={{ fontSize: 8, color: '#101828', marginBottom: 2 }}>
            {DATA.subject.email} • {DATA.subject.phone}
          </Text>
          <Text type='normal' style={{ fontSize: 8, color: '#101828', marginBottom: 2 }}>
            {DATA.subject.address}
          </Text>
        </View>
      </View>

      {/* Product Summary Table */}
      <SectionHeader text='Ringkasan Produk' subtext='(Product Summary)' />
      <Table columns={DATA.product_summary.columns} data={DATA.product_summary.data} style={{ marginBottom: 0 }} />
      {/* Subtotal, Discount, PPN, Total */}
      <View style={{ width: '100%', alignItems: 'flex-end', marginBottom: 16 }}>
        <View style={{ width: 260, backgroundColor: '#F9FAFB' }}>
          <View style={{ flexDirection: 'row', marginBottom: 2, borderBottom: '1px solid #F2F4F7' }}>
            <Text type='normal' style={{ fontSize: 8, padding: 6, flex: 1, textAlign: 'right' }}>
              Sub Total
            </Text>
            <Text type='normal' style={{ fontSize: 8, padding: 6, paddingRight: 24, flex: 1, textAlign: 'right' }}>
              {DATA.product_summary.subtotal}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', marginBottom: 2, borderBottom: '1px solid #F2F4F7' }}>
            <Text type='normal' style={{ fontSize: 8, padding: 6, flex: 1, textAlign: 'right' }}>
              Discount
            </Text>
            <Text
              type='normal'
              style={{ fontSize: 8, paddingVertical: 6, paddingRight: 24, flex: 1, textAlign: 'right' }}
            >
              {DATA.product_summary.discount}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', marginBottom: 2, borderBottom: '1px solid #F2F4F7' }}>
            <Text type='normal' style={{ fontSize: 8, padding: 6, flex: 1, textAlign: 'right' }}>
              PPN (11/12 %)
            </Text>
            <Text
              type='normal'
              style={{ fontSize: 8, paddingVertical: 6, paddingRight: 24, flex: 1, textAlign: 'right' }}
            >
              {DATA.product_summary.ppn}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              borderBottom: '1px solid #F2F4F7',
            }}
          >
            <Text type='normal' style={{ fontWeight: 700, fontSize: 8, padding: 6, flex: 1, textAlign: 'right' }}>
              Total
            </Text>
            <Text
              type='normal'
              style={{
                fontWeight: 700,
                fontSize: 8,
                paddingVertical: 6,
                paddingRight: 24,
                flex: 1,
                textAlign: 'right',
              }}
            >
              {DATA.product_summary.total}
            </Text>
          </View>
        </View>
        <Text type='italic' style={{ fontSize: 8, marginTop: 4 }}>
          Data notasi diatas puluh delapan juta rupiah
        </Text>
      </View>
      {/* Terms and Conditions */}
      <Container>
        <Text type='normal' style={{ marginBottom: 8 }}>
          Syarat dan Ketentuan <Text type='italic'>(Terms and Conditions)</Text>
        </Text>
        {DATA.terms.map((term, idx) => (
          <View key={term.id} style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 }}>
            <Text type='normal' style={{ fontSize: 9, marginRight: 4 }}>
              {idx + 1}.
            </Text>
            <View>
              <Text type='normal' style={{ fontSize: 9, marginBottom: 2 }}>
                {term.text}
              </Text>
              <Text type='italic' style={{ fontSize: 9 }}>
                {term.text_eng}
              </Text>
            </View>
          </View>
        ))}
        <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center' }}>
          <Text type='normal' style={{ fontSize: 9, width: 100 }}>
            Bantuan <Text type='italic'>(Help)</Text>
          </Text>
          <Text type='normal' style={{ fontSize: 9 }}>
            :{'   '}
            {DATA.help.phone}
            {'   '}
            {DATA.help.email}
          </Text>
        </View>
      </Container>
    </Layout>
  )
}

export default QuotationPdf
