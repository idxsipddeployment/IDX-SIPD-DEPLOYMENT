import { StyleSheet, View } from '@react-pdf/renderer'
import SectionHeader from './sectionHeader'
import Container from './container'
import Text from './text'

interface AgreementProps {
  title: string
  subtitle: string
  paragraphs: {
    text: string
    text_eng: string
  }[]
}

const INDENT = '\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0' // 5 non-breaking spaces for first-line indent

const agreementStyles = StyleSheet.create({
  normal: {
    marginBottom: 8,
  },
  italic: {
    marginBottom: 8,
    fontStyle: 'italic',
  },
})

const Agreement = ({ title, subtitle, paragraphs }: AgreementProps) => {
  return (
    <View>
      <SectionHeader text={title} subtext={subtitle} />
      <Container>
        {paragraphs.map((p, idx) => (
          <View key={idx}>
            <Text type='normal' style={agreementStyles.normal}>
              {INDENT}
              {p.text}
            </Text>
            <Text type='italic' style={agreementStyles.italic}>
              {INDENT}
              {p.text_eng}
            </Text>
          </View>
        ))}
      </Container>

      <View>
        <Text type='normal' style={{ color: '#101828', marginBottom: 2 }}>
          Saya menyetujui Formulir Aplikasi ini <Text type='italic'>(I agree to this Application Form).</Text>
        </Text>
        <Text type='normal' style={{ color: '#101828' }}>
          Disepakati oleh perwakilan yang sah dari perusahaan{' '}
          <Text type='italic'>(Agreed by an authorized representative of the Company).</Text>
        </Text>
      </View>

      <View style={{ marginTop: 24 }}>
        <Text type='normal' style={{ color: '#101828', marginBottom: 2 }}>
          Tanggal Tanda Tangan <Text type='italic'>(Signature Date)</Text> :
        </Text>
        <View
          style={{
            borderBottom: '1px solid #D0D5DD',
            width: 160,
            height: 100,
            marginBottom: 8,
          }}
        ></View>
        <Text type='normal' style={{ color: '#101828', marginBottom: 2 }}>
          Nama <Text type='italic'>(Name)</Text> :
        </Text>
        <Text type='normal' style={{ color: '#101828', marginBottom: 2 }}>
          Jabatan <Text type='italic'>(Title)</Text> :
        </Text>
      </View>
    </View>
  )
}

export default Agreement
