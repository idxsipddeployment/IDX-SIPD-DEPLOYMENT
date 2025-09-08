import { decodeStringHashedToJSON, parseJSONtoStringHashed } from '@/lib/hash'

export type Store = {
  key: string
  getState: () => any
  setState: (value: string) => void
  removeState: () => void
}

const localStorageStore: (key: string) => Store = (key: string) => {
  return {
    key,

    getState() {
      if (typeof window !== 'undefined') {
        const hashedData = localStorage.getItem(this.key)

        if (hashedData) {
          try {
            return decodeStringHashedToJSON(hashedData)
          } catch (error) {
            localStorage.removeItem(this.key)
          }
        }
      }
      return null
    },

    setState(value: string) {
      if (typeof window !== 'undefined') {
        try {
          const hashedData = parseJSONtoStringHashed(value)
          localStorage.setItem(this.key, hashedData)
        } catch (error) {
          localStorage.removeItem(this.key)
        }
      }
    },

    removeState() {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(this.key)
      }
    },
  }
}

export default localStorageStore
