import { View, Text, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  root: {
    width: 523,
    minHeight: 24,
    paddingTop: 6,
    paddingRight: 8,
    paddingBottom: 6,
    paddingLeft: 8,
    justifyContent: 'center',
    backgroundColor: '#A33333',
    marginBottom: 12,
  },
  text: {
    fontFamily: 'Open Sans',
    fontWeight: 500,
    fontSize: 10,
    color: '#fff',
    letterSpacing: 0,
  },
  subtext: {
    fontFamily: 'Open Sans',
    fontWeight: 400,
    fontSize: 10,
    color: '#fff',
    letterSpacing: 0,
    fontStyle: 'italic',
  },
})

const SectionHeader = ({ text, subtext }: { text: string; subtext: string }) => (
  <View style={styles.root}>
    <Text style={styles.text}>
      {text}
      {'  '}
      <Text style={styles.subtext}>{subtext}</Text>
    </Text>
  </View>
)

export default SectionHeader
