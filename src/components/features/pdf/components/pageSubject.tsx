import { Text, View } from '@react-pdf/renderer'

const PageSubject = ({
  no,
  subject,
  subject_subtitle,
  date,
}: {
  no: string
  subject: string
  subject_subtitle: string
  date: string
}) => {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
      <View style={{ flexDirection: 'column', width: '100%' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 4 }}>
          <View style={{ width: 48, flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
            <Text style={{ fontSize: 10, color: '#667085', flex: 1 }}>No.</Text>
            <Text style={{ fontSize: 10, color: '#667085' }}>:</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 10, color: '#101828' }}>{no}</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
          <View style={{ width: 48, flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
            <Text style={{ fontSize: 10, color: '#667085', flex: 1 }}>
              Perihal <Text style={{ fontStyle: 'italic' }}>(Subject)</Text>
            </Text>
            <Text style={{ fontSize: 10, color: '#667085' }}>:</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 10, color: '#101828' }}>{subject}</Text>
            <Text style={{ fontSize: 10, color: '#101828', fontStyle: 'italic' }}>{subject_subtitle}</Text>
          </View>
        </View>
      </View>
      <Text style={{ fontSize: 10 }}>{date}</Text>
    </View>
  )
}

export default PageSubject
