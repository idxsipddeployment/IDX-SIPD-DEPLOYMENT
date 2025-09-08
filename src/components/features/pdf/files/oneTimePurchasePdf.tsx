import { View } from '@react-pdf/renderer'
import { Item, SectionItems } from '../components/item'
import PageSubject from '../components/pageSubject'
import SectionHeader from '../components/sectionHeader'
import { Layout } from '../components/layout'
import Table from '../components/table'
import Text from '../components/text'
import Agreement from '../components/agreement'
import Container from '../components/container'

const DATA = {
  subject: {
    no: 'SP-00013/BEI.HKM/01-2025',
    subject: 'Pembelian Produk Baru',
    subject_subtitle: 'One Time Purchase Product',
    date: '15 April 2025',
  },
  purchaser_information: {
    title: 'Informasi Pembeli Produk',
    subtitle: '(Purchaser Information)',
    items: [
      { title: 'Nama Pembeli Produk', subtitle: '(Purchaser Name)', value: 'Rony Gunawan' },
      { title: 'Tipe Penerima Lisensi', subtitle: '(Licensee Type)', value: 'Personal' },
      { title: 'Domisili Penerima Lisensi', subtitle: '(Licensee Domicile)', value: 'Local' },
      { title: 'Nomor Ponsel', subtitle: '(Mobile Phone Number)', value: '021-23588658' },
      { title: 'Surel', subtitle: '(Email)', value: 'ronygunawan@gmail.com' },
      {
        title: 'Alamat Korespondensi',
        subtitle: '(Correspondence Address)',
        value: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      },
    ],
  },
  product_descriptions: [
    {
      title: 'Deskripsi Produk',
      subtitle: '(Product Description)',
      items: [
        { title: 'Klasifikasi Produk', subtitle: '(Product Classification)', value: 'IDX Market Data' },
        { title: 'Nama Produk', subtitle: '(Product Name)', value: 'IDX Equity Real Time 5 Level Market Depth' },
        { title: 'Penyedia Koneksi', subtitle: '(Connection Source)', value: 'Direct: NSP\nIndirect: Data Vendor' },
        { title: 'Tipe Koneksi', subtitle: '(Connection Type)', value: 'Main Connection' },
        { title: 'Periode Produk', subtitle: '(Product Period)', value: '12/02/2024 - 12/02/2025' },
        { title: 'Kuantitas Produk', subtitle: '(Product Quantity)', value: '12' },
        { title: 'Harga per Kuantitas', subtitle: '(Price per Quantity)', value: 'IDR 8.000.000' },
        { title: 'Harga Total', subtitle: '(Total Price)', value: 'IDR 96.000.000' },
      ],
    },
    {
      title: 'Deskripsi Produk',
      subtitle: '(Product Description)',
      items: [
        { title: 'Klasifikasi Produk', subtitle: '(Product Classification)', value: 'IDX Market Data' },
        { title: 'Nama Produk', subtitle: '(Product Name)', value: 'IDX Equity Real Time 5 Level Market Depth' },
        { title: 'Penyedia Koneksi', subtitle: '(Connection Source)', value: 'Direct: NSP\nIndirect: Data Vendor' },
        { title: 'Tipe Koneksi', subtitle: '(Connection Type)', value: 'Main Connection' },
        { title: 'Periode Produk', subtitle: '(Product Period)', value: '12/02/2024 - 12/02/2025' },
        { title: 'Kuantitas Produk', subtitle: '(Product Quantity)', value: '12' },
        { title: 'Harga per Kuantitas', subtitle: '(Price per Quantity)', value: 'IDR 8.000.000' },
        { title: 'Harga Total', subtitle: '(Total Price)', value: 'IDR 96.000.000' },
      ],
    },
  ],
  product_summary: {
    title: 'Ringkasan Produk',
    subtitle: '(Product Summary)',
    columns: [
      { label: 'Nama Produk', sublabel: 'Product Name' },
      { label: 'Penyedia Koneksi', sublabel: 'Connection Source' },
      { label: 'Periode Produk', sublabel: 'Product Period' },
      { label: 'Harga per Kuantitas', sublabel: 'Price per Quantity' },
      { label: 'Kuantitas Produk', sublabel: 'Product Quantity' },
      { label: 'Harga Total', sublabel: 'Total Price' },
    ],
    data: [
      [
        'IDX Equity Real Time 5 Level Market Depth',
        'Direct: NSP\nIndirect: Data Vendor',
        '12/02/2024 - 12/02/2025',
        'IDR 8.000.000',
        '12',
        'IDR 96.000.000',
      ],
      [
        'IDX Equity Real Time 5 Level Market Depth',
        'Direct: NSP\nIndirect: Data Vendor',
        '12/02/2024 - 12/02/2025',
        'IDR 8.000.000',
        '12',
        'IDR 96.000.000',
      ],
      [
        'IDX Equity Real Time 5 Level Market Depth',
        'Direct: NSP\nIndirect: Data Vendor',
        '12/02/2024 - 12/02/2025',
        'IDR 8.000.000',
        '12',
        'IDR 96.000.000',
      ],
    ],
    total_label: 'Total',
    total_value: 'IDR 288.000.000',
    description:
      'Untuk pembelian produk dan/atau koneksi baru, tanggal pembelian akan efektif setelah pengajuan berlangganan disetujui oleh PT Bursa Efek Indonesia yang dapat dilihat pada Portal IDX Data (data.idx.co.id)',
    description_eng:
      '(For the purchase of new products and/or connections, the purchase date will be effective after the subscription application is approved by Indonesia Stock Exchange, which can be viewed on the IDX Data Portal (data.idx.co.id))',
  },
  agreement: {
    title: 'Persetujuan',
    subtitle: '(Agreement)',
    paragraphs: [
      {
        text: 'Formulir Aplikasi Lisensi ini merupakan satu kesatuan yang tidak dapat dipisahkan dari Perjanjian Lisensi yang disetujui oleh Penerima Lisensi dan PT Bursa Efek Indonesia serta Ketentuan Umum Penggunaan Lisensi ("Ketentuan Umum"), dan oleh karenanya Penerima Lisensi tunduk pada persyaratan dan ketentuan di dalamnya.',
        text_eng:
          'This License Application Form shall constitute an integral and inseparable part of the License Agreement entered into by the Licensee and Indonesia Stock Exchange and the General Terms of License Usage ("General Terms"), and therefore the Licensee shall be subject to the terms and conditions therein.',
      },
      {
        text: 'Dengan menyetujui Formulir Aplikasi Lisensi ini, maka Penerima Lisensi juga bersedia untuk terikat pada ketentuan-ketentuan dan syarat-syarat dalam Perjanjian Lisensi dan Ketentuan Umum.',
        text_eng:
          'By agreeing to this License Application Form, the Licensee shall also agree to be bound by the terms and conditions of the License Agreement and the General Terms.',
      },
      {
        text: 'Formulir Aplikasi Lisensi ini belum mengikat sampai disetujui oleh PT Bursa Efek Indonesia.',
        text_eng: 'This License Application Form shall not be binding until approved by Indonesia Stock Exchange.',
      },
    ],
  },
  notification_address: {
    title: 'Alamat Pemberitahuan',
    subtitle: '(Notification Address)',
    address:
      'PT Bursa Efek Indonesia (Indonesia Stock Exchange)\nUp./ Attn.: Direktur Perdagangan dan Pengaturan Anggota\nBursa Gedung Bursa Efek Jakarta, Tower 1,\nLantai 6, Jl. Jend. Sudirman Kav. 52-53,\nJakarta 12190, Indonesia',
    phone: '021-23588658',
    fax: '021-23588658',
    email: 'idxdata@idx.co.id',
  },
}

const OneTimePurchasePdf = () => {
  return (
    <Layout>
      <PageSubject
        no={DATA.subject.no}
        subject={DATA.subject.subject}
        subject_subtitle={DATA.subject.subject_subtitle}
        date={DATA.subject.date}
      />
      <SectionItems
        items={DATA.purchaser_information.items}
        title={DATA.purchaser_information.title}
        subtitle={DATA.purchaser_information.subtitle}
      />
      {DATA.product_descriptions.map((desc, idx) => (
        <View break={idx !== 0} key={idx}>
          <SectionItems items={desc.items} title={desc.title} subtitle={desc.subtitle} />
        </View>
      ))}
      <View break>
        <SectionHeader text={DATA.product_summary.title} subtext={DATA.product_summary.subtitle} />
        <Table
          columns={DATA.product_summary.columns}
          data={DATA.product_summary.data}
          footerLabel={DATA.product_summary.total_label}
          footerValue={DATA.product_summary.total_value}
        />
        <Container>
          <Text type='normal' style={{ marginBottom: 8, textAlign: 'center' }}>
            {DATA.product_summary.description}
          </Text>
          <Text type='italic' style={{ textAlign: 'center' }}>
            {DATA.product_summary.description_eng}
          </Text>
        </Container>

        <View>
          <SectionHeader text={DATA.notification_address.title} subtext={DATA.notification_address.subtitle} />
          <View style={{ flexDirection: 'row', width: '100%', alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <Text type='normal' style={{ fontSize: 8, color: '#667085' }}>
                {DATA.notification_address.address}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Item title='Telepon Kantor' value={DATA.notification_address.phone} font='small' />
              <Item title='Fax' value={DATA.notification_address.fax} font='small' />
              <Item title='Email' value={DATA.notification_address.email} font='small' />
            </View>
          </View>
        </View>
      </View>
      <View break>
        <Agreement
          title={DATA.agreement.title}
          subtitle={DATA.agreement.subtitle}
          paragraphs={DATA.agreement.paragraphs}
        />
      </View>
    </Layout>
  )
}

export default OneTimePurchasePdf
