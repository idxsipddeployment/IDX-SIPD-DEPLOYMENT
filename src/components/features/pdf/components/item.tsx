import { Text, View } from '@react-pdf/renderer'
import SectionHeader from './sectionHeader'

export interface ItemProps {
  title: any
  value: string
  subtitle?: string
  font?: 'normal' | 'small'
  marked?: boolean
}

const Item = ({ title, value, subtitle, font = 'normal', marked }: ItemProps) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', width: '100%', marginBottom: 8 }}>
      <View style={{ width: '50%', flexDirection: 'row', alignItems: 'flex-start', marginRight: 8 }}>
        <View style={{ width: '100%', flexDirection: 'column', flex: 1 }}>
          <Text style={{ fontSize: font === 'normal' ? 10 : 8, color: '#667085' }}>{title}</Text>
          {subtitle && (
            <Text style={{ fontSize: font === 'normal' ? 10 : 8, color: '#667085', fontStyle: 'italic' }}>
              {subtitle}
            </Text>
          )}
        </View>
        <Text style={{ fontSize: font === 'normal' ? 10 : 8, color: '#667085' }}>:</Text>
      </View>
      <View style={{ width: '50%' }}>
        <Text
          style={{
            fontSize: font === 'normal' ? 10 : 8,
            color: marked ? '#085387' : '#101828',
            fontWeight: marked ? 700 : 400,
          }}
        >
          {value}
        </Text>
      </View>
    </View>
  )
}

const SectionItems = ({
  items,
  title,
  subtitle,
  marked,
}: {
  items: ItemProps[]
  title: string
  subtitle: string
  marked?: boolean
}) => {
  return (
    <View style={{ flexDirection: 'column', alignItems: 'flex-start', width: '100%', marginBottom: 12 }}>
      <SectionHeader text={title} subtext={subtitle} />
      {items.map((item, index) => (
        <Item key={index} {...item} marked={marked} />
      ))}
    </View>
  )
}

export { Item, SectionItems }
