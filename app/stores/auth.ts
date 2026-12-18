import { defineStore } from 'pinia'
import type { UserProfile } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const loading = ref(false)
  const initialized = ref(false)

  const isAuthenticated = computed(() => user.value !== null)
  const displayName = computed(() => user.value?.displayName || user.value?.email || 'Hesabım')

  function setUser(profile: UserProfile | null): void {
    user.value = profile
  }

  function setLoading(state: boolean): void {
    loading.value = state
  }

  function setInitialized(state: boolean): void {
    initialized.value = state
  }

  return {
    user,
    loading,
    initialized,
    isAuthenticated,
    displayName,
    setUser,
    setLoading,
    setInitialized,
  }
})
