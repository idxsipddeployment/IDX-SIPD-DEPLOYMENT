//DELETE THIS DEPENDENCY & FILE AFTER USING

import { faker } from '@faker-js/faker'

export type Person = {
  id: string
  firstName: string
  lastName: string
  email: string
  age: number
  visits: number
  progress: number
  status: 'relationship' | 'complicated' | 'single'
  created_date: Date
  subRows?: Person[]
}

const range = (len: number) => {
  const arr: number[] = []
  for (let i = 0; i < len; i++) {
    arr.push(i)
  }
  return arr
}

const newPerson = (): Person => {
  return {
    id: faker.string.uuid(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    age: faker.number.int(40),
    visits: faker.number.int(1000),
    progress: faker.number.int(100),
    created_date: faker.date.anytime(),
    status: faker.helpers.shuffle<Person['status']>(['relationship', 'complicated', 'single'])[0]!,
  }
}

export function makeData(...lens: number[]) {
  const makeDataLevel = (depth = 0): Person[] => {
    const len = lens[depth]!
    return range(len).map((d): Person => {
      return {
        ...newPerson(),
        subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
      }
    })
  }

  return makeDataLevel()
}

export async function fetchTableData(options: {
  pageIndex: number
  pageSize: number
  sortBy?: keyof Person // Sort by which field
  sortOrder?: 'asc' | 'desc' // 'asc' for ascending, 'desc' for descending
  searchText?: string // Search text
}) {
  //Generate Data
  const data = makeData(70, 5, 3)

  // Simulate some network latency
  await new Promise((r) => setTimeout(r, 500))

  let filteredData = data.slice()

  // Filter data based on search text
  if (options.searchText) {
    const searchTextLower = options.searchText.toLowerCase()
    filteredData = filteredData.filter(
      (person) =>
        person.firstName.toLowerCase().includes(searchTextLower) ||
        person.lastName.toLowerCase().includes(searchTextLower) ||
        person.status.toLowerCase().includes(searchTextLower),
    )
  }

  // Sort data
  if (options.sortBy && options.sortOrder) {
    filteredData.sort((a, b) => {
      if (options.sortBy && options.sortOrder) {
        // Type guard
        if (options.sortOrder === 'asc') {
          return a[options.sortBy]! > b[options.sortBy]! ? 1 : -1
        } else {
          return a[options.sortBy]! < b[options.sortBy]! ? 1 : -1
        }
      } else {
        return 0
      }
    })
  }

  const startIndex = options.pageIndex * options.pageSize
  const endIndex = (options.pageIndex + 1) * options.pageSize
  const slicedData = filteredData.slice(startIndex, endIndex)

  return {
    data: {
      data: slicedData,
      paginate: {
        per_page: options.pageSize,
        current_page: options.pageIndex,
        total_data: filteredData.length,
        total_page: Math.ceil(filteredData.length / options.pageSize),
      },
    },
  }
}
