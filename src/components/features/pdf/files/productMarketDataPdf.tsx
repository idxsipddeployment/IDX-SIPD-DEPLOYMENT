import { View, StyleSheet } from '@react-pdf/renderer'
import { Item, SectionItems } from '../components/item'
import PageSubject from '../components/pageSubject'
import SectionHeader from '../components/sectionHeader'
import { Layout } from '../components/layout'
import Table from '../components/table'
import Container from '../components/container'
import Text from '../components/text'
import Agreement from '../components/agreement'

const product_data_tabel = {
  columns: [
    { label: 'Tipe Koneksi', sublabel: 'Connection Type' },
    { label: 'Penyedia Koneksi', sublabel: 'Connection Source' },
    { label: 'Harga Produk/bulan', sublabel: 'License Fee/months' },
    { label: 'Jumlah Koneksi', sublabel: 'Num. of Connection' },
    { label: 'Harga Total/bulan', sublabel: 'Total Fee/months' },
  ],
  data: [
    ['Main Connection', 'IDX', 'IDR 8.000.000', '1', 'IDR 8.000.000'],
    ['Additional Connection', 'Biznet', 'IDR 4.000.000', '2', 'IDR 8.000.000'],
    ['Additional Connection', 'CBN', 'IDR 4.000.000', '1', 'IDR 4.000.000'],
  ],
  total_label: 'Total Harga',
  total_value: 'IDR 20.000.000',
}

const subscription_summary_tabel = {
  columns: [
    { label: 'Kode Produk', sublabel: 'Product Number' },
    { label: 'Nama Produk', sublabel: 'Product Name' },
    { label: 'Jenis Permohonan', sublabel: 'Type of Application' },
    { label: 'Kategori Koneksi', sublabel: 'Connection Category' },
    { label: 'Tgl. Berlangganan', sublabel: 'Subscription Date' },
    { label: 'Jumlah Koneksi', sublabel: 'Num. of Connection' },
    { label: 'Harga/bulan', sublabel: 'Fee/months' },
  ],
  data: [
    ['-', 'IDX Equity Real Time 5 Level Market Depth', 'New', 'Main', '-', '4', 'IDR 20.000.000'],
    ['-', 'IDX Equity EOD', 'New', 'Additional', '-', '4', 'IDR 8.000.000'],
    ['VL.0324', 'Produk C', 'Existing', 'Main', '15/10/2024', '2', 'IDR 12.000.000'],
  ],
  total_label: 'Total',
  total_value: 'IDR 40.000.000',
}

const appendix = {
  columns: [
    { label: 'Nama Perusahaan', sublabel: 'Company Name' },
    { label: 'Alamat Perusahaan', sublabel: 'Company Address' },
    { label: 'Kontak Email Perusahaan', sublabel: 'Company Email’s Contact' },
    { label: 'Porsi Kepemilikan', sublabel: 'Ownership Portion' },
  ],
  data: [
    [
      'PT Teknologi Komunikasi',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'info@tech.id',
      '20%',
    ],
    [
      'Investment Bankers',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'investment@bankers.id',
      '20%',
    ],
    [
      'PT Teknologi Komunikasi',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'info@tech.id',
      '20%',
    ],
    [
      'Investment Bankers',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'investment@bankers.id',
      '20%',
    ],
    [
      'PT Teknologi Komunikasi',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'info@tech.id',
      '20%',
    ],
    [
      'Investment Bankers',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'investment@bankers.id',
      '20%',
    ],
    [
      'PT Teknologi Komunikasi',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'info@tech.id',
      '20%',
    ],
    [
      'Investment Bankers',
      'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
      'investment@bankers.id',
      '20%',
    ],
  ],
}

const DATA = {
  subject: {
    no: 'SP-00013/BEI.HKM/01-2025',
    subject: 'Pembelian Produk Baru',
    subject_subtitle: 'One Time Purchase Product',
    date: '15 April 2025',
  },

  licensee_type: {
    title: 'Informasi Penerima Lisensi',
    subtitle: '(Type of Licensee)',
    items: [
      { title: 'Nama Penerima Lisensi', subtitle: '(Licensee Name)', value: 'PT Bank Central Asia TBK' },
      { title: 'Tipe Penerima Lisensi', subtitle: '(Licensee Type)', value: 'Data Vendor' },
      { title: 'Domisili Penerima Lisensi', subtitle: '(Licensee Domicile)', value: 'Local' },
      {
        title: 'Alamat Korespondensi',
        subtitle: '(Correspondence Address)',
        value: 'Jl. Setrasari Tengah no.10\nBandung, Jawa Barat, Indonesia, 42064',
      },
      {
        title: 'Alamat Perjanjian',
        subtitle: '(Agreement Address)',
        value: 'Jl. Setrasari Tengah no.10\nBandung, Jawa Barat, Indonesia, 42064',
      },
      { title: 'Nomor Telepon Kantor', subtitle: '(Office Phone Number)', value: '021-23588658' },
      { title: 'Nomer Ponsel', subtitle: '(Mobile Phone Number)', value: '021-23588658' },
      { title: 'Tipe Akun', subtitle: '(Account Type)', value: 'Company' },
    ],
  },

  contact_information: {
    title: 'Informasi Kontak',
    subtitle: '(Contact Information)',
    items: [
      { title: 'Tipe PIC', subtitle: '(PIC Type)', value: 'Main PIC (Coordinator)' },
      { title: 'Nama PIC', subtitle: '(PIC Name)', value: 'Elly Natalia' },
      {
        title: 'Alamat',
        subtitle: '(Address)',
        value: 'Jl. Setrasari Tengah no.10\nBandung, Jawa Barat, Indonesia, 42064',
      },
      { title: 'Kode Pos', subtitle: '(ZIP Code)', value: '42064' },
      { title: 'Email', subtitle: '', value: 'admin@bca.co.id' },
      { title: 'Telepon Kantor', subtitle: '(Office Phone)', value: '021-23588658' },
      { title: 'Telepon Ponsel', subtitle: '(Mobile Phone)', value: '021-23588658' },
    ],
  },

  product_description_1: {
    title: 'Deskripsi Produk',
    subtitle: '(Product Description)',
    items: [
      { title: 'Klasifikasi Produk', subtitle: '(Product Classification)', value: 'IDX Market Data' },
      { title: 'Nama Produk', subtitle: '(Product Name)', value: 'IDX Equity Real Time 5 Level Market Depth' },
      { title: 'Jenis Koneksi', subtitle: '(Connection Type)', value: 'Direct' },
      { title: 'Tujuan Penggunaan', subtitle: '(Usage Purpose)', value: 'Display' },
      { title: 'Jumlah Koneksi', subtitle: '(Number Of Connection)', value: '4' },
      { title: 'Penerima Layanan', subtitle: '(Service Recipient)', value: 'Non Group' },
      { title: 'Detail Penggunaan', subtitle: '(Usage Details)', value: 'Display on Applications' },
      { title: 'Frekuensi Data', subtitle: '(Data Frequency)', value: 'Real Time' },
      {
        title: 'Alamat Penagihan',
        subtitle: '(Billing Address)',
        value: 'Jl. Setrasari Tengah no.10\nBandung, Jawa Barat, Indonesia, 42064',
      },
    ],
    product_data: product_data_tabel,
  },

  product_description_2: {
    title: 'Deskripsi Produk',
    subtitle: '(Product Description)',
    items: [
      { title: 'Klasifikasi Produk', subtitle: '(Product Classification)', value: 'IDX Market Data' },
      { title: 'Nama Produk', subtitle: '(Product Name)', value: 'IDX Equity EOD' },
      { title: 'Jenis Koneksi', subtitle: '(Connection Type)', value: 'Direct' },
      { title: 'Tujuan Penggunaan', subtitle: '(Usage Purpose)', value: 'Display' },
      { title: 'Jumlah Koneksi', subtitle: '(Number Of Connection)', value: '3' },
      { title: 'Penerima Layanan', subtitle: '(Service Recipient)', value: 'Non Group' },
      {
        title: 'Detail Penggunaan',
        subtitle: '(Usage Details)',
        value: 'Display on Applications\nDisplay on Terminal\nDisplay on Website',
      },
      { title: 'Frekuensi Data', subtitle: '(Data Frequency)', value: 'Real Time' },
      {
        title: 'Alamat Penagihan',
        subtitle: '(Billing Address)',
        value: 'Jl. Setrasari Tengah no.10\nBandung, Jawa Barat, Indonesia, 42064',
      },
    ],
    product_data: product_data_tabel,
  },

  subscription_summary: {
    title: 'Ringkasan Langganan',
    subtitle: '(Subscription Summary)',
    subscription_product_summary: subscription_summary_tabel,
    subscription_summary: {
      description:
        'Untuk penambahan produk dan/atau koneksi baru, tanggal berlangganan akan efektif setelah pengajuan berlangganan disetujui oleh PT Bursa Efek Indonesia yang dapat dilihat pada Portal IDX Data (data.idx.co.id)',
      description_eng:
        '(For the addition of new products and/or connections, the subscription date will be effective after the subscription application is approved by PT Bursa Efek Indonesia, which can be viewed on the IDX Data Portal (data.idx.co.id))',
    },
  },

  notificaiton_address: {
    title: 'Alamat Pemberitahuan',
    subtitle: '(Notification Address)',

    address:
      'PT Bursa Efek Indonesia (Indonesia Stock Exchange)\nUp./ Attn.: Direktur Perdagangan dan Pengaturan Anggota\nBursa Gedung Bursa Efek Jakarta, Tower 1,\nLantai 6, Jl. Jend. Sudirman Kav. 52-53,\nJakarta 12190, Indonesia',
    phone: '021-23588658',
    fax: '021-23588658',
    email: 'idxdata@idx.co.id',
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

  appendix: {
    title: 'Lampiran',
    subtitle: '(Appendix)',
    table_title: 'List Afiliasi Perusahaan',
    table_subtitle: '(List of Affiliated Companies)',
    appendix: appendix,
  },
}

const ProductMarketDataPdf = () => {
  return (
    <Layout>
      <PageSubject
        no={DATA.subject.no}
        subject={DATA.subject.subject}
        subject_subtitle={DATA.subject.subject_subtitle}
        date={DATA.subject.date}
      />
      <SectionItems
        items={DATA.licensee_type.items}
        title={DATA.licensee_type.title}
        subtitle={DATA.licensee_type.subtitle}
      />
      <SectionItems
        items={DATA.contact_information.items}
        title={DATA.contact_information.title}
        subtitle={DATA.contact_information.subtitle}
      />
      <View break>
        <SectionItems
          items={DATA.product_description_1.items}
          title={DATA.product_description_1.title}
          subtitle={DATA.product_description_1.subtitle}
        />
        <Table
          columns={DATA.product_description_1.product_data.columns}
          data={DATA.product_description_1.product_data.data}
          footerLabel={DATA.product_description_1.product_data.total_label}
          footerValue={DATA.product_description_1.product_data.total_value}
        />
      </View>
      <View break>
        <Agreement
          title={DATA.agreement.title}
          subtitle={DATA.agreement.subtitle}
          paragraphs={DATA.agreement.paragraphs}
        />
      </View>
      <View break>
        <SectionItems
          items={DATA.product_description_2.items}
          title={DATA.product_description_2.title}
          subtitle={DATA.product_description_2.subtitle}
        />
        <Table
          columns={DATA.product_description_2.product_data.columns}
          data={DATA.product_description_2.product_data.data}
          footerLabel={DATA.product_description_2.product_data.total_label}
          footerValue={DATA.product_description_2.product_data.total_value}
        />
      </View>
      <View break>
        <SectionHeader text={DATA.subscription_summary.title} subtext={DATA.subscription_summary.subtitle} />
        <Table
          columns={DATA.subscription_summary.subscription_product_summary.columns}
          data={DATA.subscription_summary.subscription_product_summary.data}
          footerLabel={DATA.subscription_summary.subscription_product_summary.total_label}
          footerValue={DATA.subscription_summary.subscription_product_summary.total_value}
        />
        <Container>
          <Text
            type='normal'
            style={{
              marginBottom: 8,
              textAlign: 'center',
            }}
          >
            {DATA.subscription_summary.subscription_summary.description}
          </Text>
          <Text
            type='italic'
            style={{
              textAlign: 'center',
            }}
          >
            {DATA.subscription_summary.subscription_summary.description_eng}
          </Text>
        </Container>
        <SectionHeader text={DATA.notificaiton_address.title} subtext={DATA.notificaiton_address.subtitle} />
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            alignItems: 'flex-start',
          }}
        >
          <View
            style={{
              flex: 1,
            }}
          >
            <Text type='normal' style={{ fontSize: 8, color: '#667085' }}>
              {DATA.notificaiton_address.address}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Item title='Telepon Kantor' value={DATA.notificaiton_address.phone} font='small' />
            <Item title='Fax' value={DATA.notificaiton_address.fax} font='small' />
            <Item title='Email' value={DATA.notificaiton_address.email} font='small' />
          </View>
        </View>
      </View>

      <View break>
        <SectionHeader text={DATA.appendix.title} subtext={DATA.appendix.subtitle} />
        <Text type='normal' style={{ fontWeight: 500, marginBottom: 12, color: '#101828' }}>
          {DATA.appendix.table_title}{' '}
          <Text type='italic' style={{ fontWeight: 500, color: '#101828' }}>
            {DATA.appendix.table_subtitle}
          </Text>
        </Text>
        <Table columns={DATA.appendix.appendix.columns} data={DATA.appendix.appendix.data} />
      </View>
    </Layout>
  )
}

export default ProductMarketDataPdf
