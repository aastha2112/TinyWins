import { Platform } from 'react-native'

const ONBOARDING_KEY_PREFIX = 'onboarding-complete-'

function getStore() {
  if (Platform.OS === 'web') {
    return {
      async getItemAsync(key: string) { return localStorage.getItem(key) },
      async setItemAsync(key: string, value: string) { localStorage.setItem(key, value) },
      async deleteItemAsync(key: string) { localStorage.removeItem(key) },
    }
  }
  try {
    const SecureStore = require('expo-secure-store')
    return {
      async getItemAsync(key: string) { return await SecureStore.getItemAsync(key) },
      async setItemAsync(key: string, value: string) { return await SecureStore.setItemAsync(key, value) },
      async deleteItemAsync(key: string) { return await SecureStore.deleteItemAsync(key) },
    }
  } catch (e) {
    console.log('SECURESTORE REQUIRE FAILED:', e)
    return {
      async getItemAsync(_key: string) { return null },
      async setItemAsync(_key: string, _value: string) {},
      async deleteItemAsync(_key: string) {},
    }
  }
}

const store = getStore()

export const onboardingStorage = {
  async isComplete(userId: string): Promise<boolean> {
    try {
      return (await store.getItemAsync(ONBOARDING_KEY_PREFIX + userId)) === 'true'
    } catch (error) {
      console.log('ERROR READING ONBOARDING FLAG:', error)
      return false
    }
  },
  async markComplete(userId: string): Promise<void> {
    try {
      await store.setItemAsync(ONBOARDING_KEY_PREFIX + userId, 'true')
    } catch (error) {
      console.log('ERROR SAVING ONBOARDING FLAG:', error)
    }
  },
  async clear(userId: string): Promise<void> {
    try {
      await store.deleteItemAsync(ONBOARDING_KEY_PREFIX + userId)
    } catch (error) {
      console.log('ERROR CLEARING ONBOARDING FLAG:', error)
    }
  },
}
