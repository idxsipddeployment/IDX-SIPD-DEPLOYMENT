import CryptoJS from 'crypto-js'

const SECRET_KEY = '9qM8CAv91kp24RlLmO7NUZAQ24RLW8Jg' // Store this key securely, it's used for encryption and decryption

// Function to hash the data
export const hashData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString()
}

// Function to decode the data
export const decodeData = (hashedData: string): string => {
  if (!hashedData) return ''

  const bytes = CryptoJS.AES.decrypt(hashedData, SECRET_KEY)
  return bytes.toString(CryptoJS.enc.Utf8)
}

export const parseJSONtoStringHashed = (data: any): any => {
  const hashedData = hashData(JSON.stringify(data))
  return hashedData
}

export const decodeStringHashedToJSON = (hashedData: string): any => {
  const decodedData = decodeData(hashedData)
  return !!decodedData ? JSON.parse(decodedData) : null
}
