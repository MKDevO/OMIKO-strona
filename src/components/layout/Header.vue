<template>
  <header class="sticky top-0 z-50 py-4 px-4 sm:px-6 lg:px-8">
    <nav class="max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gray-200/50">
      <div class="px-4 sm:px-6 lg:px-8">
        <div class="relative flex items-center justify-between h-16">
          <!-- Logo -->
          <div class="flex items-center z-10">
            <RouterLink
              to="/"
              class="text-xl font-bold text-primary hover:text-primary-dark transition-all duration-200 flex items-center gap-2"
            >
              OMIKO
            </RouterLink>
          </div>

          <!-- Desktop Navigation - Centered on Screen -->
          <div class="hidden md:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
            <RouterLink
              v-for="link in navigationLinks"
              :key="link.path"
              :to="link.path"
              class="text-sm font-medium text-text-secondary hover:text-text-primary transition-all duration-200"
              active-class="text-text-primary"
            >
              {{ link.name }}
            </RouterLink>
          </div>

          <!-- Desktop CTA Buttons -->
          <div class="hidden md:flex items-center gap-3 z-10">
            <RouterLink
              to="/contact"
              class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-primary border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm transition-all duration-200 ease-in-out"
            >
              Umów się na spotkanie
            </RouterLink>
            <!-- <RouterLink
              to="/contact"
              class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary rounded-lg hover:opacity-90 transition-opacity shadow-sm"
            >
              Rozpocznij →
            </RouterLink> -->
          </div>

          <!-- Mobile menu button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden text-text-primary hover:text-primary transition-colors p-2 rounded-lg hover:bg-gray-50"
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
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden px-4 pb-4 pt-2 border-t border-gray-200"
      >
        <div class="space-y-1">
          <RouterLink
            v-for="link in navigationLinks"
            :key="link.path"
            :to="link.path"
            @click="closeMobileMenu"
            class="block px-3 py-3 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-gray-50 rounded-lg transition-colors"
            active-class="text-text-primary bg-gray-50"
          >
            {{ link.name }}
          </RouterLink>
        </div>
        <div class="mt-4 space-y-2">
          <RouterLink
            to="/contact"
            @click="closeMobileMenu"
            class="block px-4 py-2.5 text-sm font-medium text-text-primary border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            Skontaktuj się
          </RouterLink>
          <RouterLink
            to="/contact"
            @click="closeMobileMenu"
            class="block px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary rounded-lg hover:opacity-90 transition-opacity text-center shadow-sm"
          >
            Rozpocznij →
          </RouterLink>
        </div>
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
