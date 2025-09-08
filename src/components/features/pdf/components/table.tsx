import { View, Text, StyleSheet } from '@react-pdf/renderer'

interface TableColumn {
  label: string
  sublabel?: string
}

interface TableData {
  marked?: boolean
  value: string
}

interface TableProps {
  columns: TableColumn[]
  data: (TableData[] | string[])[]
  footerLabel?: string
  footerValue?: string
  style?: any
}

const styles = StyleSheet.create({
  table: {
    width: '100%',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottom: '1px solid #F2F4F7',
  },
  headerCell: {
    flex: 1,
    padding: 6,
    fontSize: 8,
    color: '#344054',
    textAlign: 'left',
  },
  sublabel: {
    fontSize: 8,
    color: '#667085',
    marginTop: 2,
    fontStyle: 'italic',
  },
  row: {
    flexDirection: 'row',
    borderBottom: '1px solid #F2F4F7',
  },
  cell: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 10,
    fontSize: 8,
    color: '#344054',
    textAlign: 'left',
  },
  footerRow: {
    flexDirection: 'row',
    marginTop: 4,
    paddingTop: 4,
  },
  footerCell: {
    flex: 1,
    fontSize: 10,
    color: '#344054',
    fontWeight: 'bold',
    textAlign: 'right',
    paddingRight: 6,
  },
  footerValue: {
    fontWeight: 'bold',
    color: '#101828',
    paddingLeft: 6,
  },
})

// Normalize data to TableData[][]
function normalizeData(data: (TableData[] | string[])[]): TableData[][] {
  return data.map((row) => {
    if (typeof row[0] === 'string') {
      // row is string[]
      return (row as string[]).map((cell) => ({ value: cell }))
    }
    // row is TableData[]
    return row as TableData[]
  })
}

const Table = ({ columns, data, footerLabel, footerValue, style }: TableProps) => {
  const normalizedData = normalizeData(data)
  return (
    <View style={[styles.table, style]}>
      {/* Header */}
      <View style={styles.headerRow}>
        {columns.map((col, idx) => (
          <View key={col.label} style={styles.headerCell}>
            <Text>{col.label}</Text>
            {col.sublabel && <Text style={styles.sublabel}>{col.sublabel}</Text>}
          </View>
        ))}
      </View>
      {/* Data Rows */}
      {normalizedData.map((row, rowIdx) => {
        const isOdd = rowIdx % 2 === 0
        return (
          <View style={[styles.row, { backgroundColor: isOdd ? '#F9FAFB' : '#FFFFFF' }]} key={rowIdx}>
            {row.map((cell, colIdx) => (
              <View
                key={colIdx}
                style={[
                  styles.cell,
                  { backgroundColor: cell.marked ? '#CEE0EC' : '', fontWeight: cell.marked ? 700 : 400 },
                ]}
              >
                <Text>{cell.value}</Text>
              </View>
            ))}
          </View>
        )
      })}
      {footerLabel && footerValue && (
        <View style={styles.headerRow}>
          {columns.map((col, idx) => {
            const isLastColumn = idx === columns.length - 1
            const isSecondLastColumn = idx === columns.length - 2
            if (isLastColumn) {
              return (
                <View key={col.label} style={[styles.headerCell, { fontWeight: 'bold' }]}>
                  <Text>{footerValue}</Text>
                </View>
              )
            }
            if (isSecondLastColumn) {
              return (
                <View key={col.label} style={[styles.headerCell, { fontWeight: 'bold' }]}>
                  <Text>{footerLabel}</Text>
                </View>
              )
            }
            return <View key={col.label} style={styles.headerCell}></View>
          })}
        </View>
      )}
    </View>
  )
}

export default Table
