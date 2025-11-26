<template>
  <header class="bg-surface shadow-md sticky top-0 z-50">
    <nav class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <RouterLink
            to="/"
            class="text-2xl font-bold text-primary hover:text-primary-dark transition-colors"
          >
            OMIKO
          </RouterLink>
        </div>

        <div class="hidden md:flex items-center space-x-8">
          <RouterLink
            v-for="link in navigationLinks"
            :key="link.path"
            :to="link.path"
            class="text-text-primary hover:text-primary transition-colors font-medium"
            active-class="text-primary"
          >
            {{ link.name }}
          </RouterLink>
        </div>

        <button
          @click="toggleMobileMenu"
          class="md:hidden text-text-primary hover:text-primary transition-colors"
          aria-label="Toggle menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!isMobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div
        v-if="isMobileMenuOpen"
        class="md:hidden mt-4 pb-4 space-y-2"
      >
        <RouterLink
          v-for="link in navigationLinks"
          :key="link.path"
          :to="link.path"
          @click="closeMobileMenu"
          class="block py-2 text-text-primary hover:text-primary transition-colors font-medium"
          active-class="text-primary"
        >
          {{ link.name }}
        </RouterLink>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const isMobileMenuOpen = ref(false)

const navigationLinks = [
  { name: 'Home', path: '/' },
  { name: 'O nas', path: '/about' },
  { name: 'Usługi', path: '/services' },
  { name: 'Kontakt', path: '/contact' }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>
