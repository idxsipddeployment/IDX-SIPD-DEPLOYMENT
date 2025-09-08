import { Text as PdfText, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  normal: {
    fontSize: 10,
    color: '#344054',
  },
  italic: {
    fontSize: 10,
    color: '#667085',
    fontStyle: 'italic',
  },
})

const Text = ({ children, style, type }: { children: any; style?: any; type: 'normal' | 'italic' }) => {
  return <PdfText style={[styles[type], style]}>{children}</PdfText>
}

export default Text
