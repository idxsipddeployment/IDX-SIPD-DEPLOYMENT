import { Image, Page, Text, View } from '@react-pdf/renderer'

const Layout = ({ children }: { children: any }) => {
  return (
    <Page
      size='A4'
      style={{
        flexDirection: 'column',
        backgroundColor: '#fff',
        paddingHorizontal: 40,
        paddingTop: 35,
        paddingBottom: 55,
        fontFamily: 'Open Sans',
        color: '#101828',
      }}
    >
      <Header />
      {children}
      <Footer />
    </Page>
  )
}

const Header = ({
  title = 'Formulir Aplikasi Lisensi PT Bursa Efek Indonesia',
  subtitle = 'License Application Form of Indonesia Stock Exchange',
}: {
  title?: string
  subtitle?: string
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        borderBottom: '1px solid #D0D5DD',
        paddingBottom: 12,
        marginBottom: 14,
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
      fixed
    >
      <View>
        <Image
          style={{
            width: 61,
            height: 48,
            objectFit: 'contain',
          }}
          src='/pdf-assets/logo.png'
        />
      </View>
      <View style={{ flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
        <Text
          style={{
            fontWeight: 500,
            fontSize: 14,
            color: '#101828',
            marginBottom: 2,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontWeight: 500,
            fontSize: 10,
            color: '#667085',
          }}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  )
}

const Footer = ({ email = 'idxdata@idx.co.id', phone = '+62 (21) 66600160' }: { email?: string; phone?: string }) => {
  return (
    <View
      fixed
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'absolute',
        bottom: 25,
        borderTop: '1px solid #D0D5DD',
        fontSize: 9,
        color: '#585A5A',
        marginTop: 15,
        marginLeft: 40,
        paddingTop: 8,
        left: 0,
        width: 523,
      }}
    >
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} of ${totalPages}`} />
      <Text>
        {email}
        {'  '}
        {phone}
      </Text>
    </View>
  )
}

export { Header, Footer, Layout }
