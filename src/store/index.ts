import localStorageStore, { Store } from './localStorageStore'

const accessTokenStore: Store = localStorageStore('access_token')
const refreshTokenStore: Store = localStorageStore('refresh_token')

const removeStore = () => {
  accessTokenStore.removeState()
  refreshTokenStore.removeState()
}

export { accessTokenStore, refreshTokenStore, removeStore }
