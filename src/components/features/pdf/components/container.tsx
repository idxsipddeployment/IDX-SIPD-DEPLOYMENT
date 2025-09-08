import { View } from '@react-pdf/renderer'

const Container = ({ children }: { children: any }) => {
  return (
    <View
      style={{
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#EAECF0',
        borderRadius: 4,
        padding: 16,
        marginBottom: 16,
      }}
    >
      {children}
    </View>
  )
}

export default Container
