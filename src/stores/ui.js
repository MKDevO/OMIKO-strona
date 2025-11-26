import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const isMobileMenuOpen = ref(false)
  const isLoading = ref(false)
  const notification = ref(null)

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function closeMobileMenu() {
    isMobileMenuOpen.value = false
  }

  function setLoading(value) {
    isLoading.value = value
  }

  function showNotification(message, type = 'info') {
    notification.value = { message, type }
    setTimeout(() => {
      notification.value = null
    }, 5000)
  }

  return {
    isMobileMenuOpen,
    isLoading,
    notification,
    toggleMobileMenu,
    closeMobileMenu,
    setLoading,
    showNotification
  }
})
