<template>
  <footer class="bg-surface border-t border-gray-200 mt-auto">
    <div class="container mx-auto px-6 py-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-lg font-bold text-primary mb-4">OMIKO</h3>
          <p class="text-text-secondary text-sm">
            Profesjonalne usługi dla Twojej firmy.
          </p>
        </div>

        <div>
          <h4 class="font-semibold text-text-primary mb-4">Szybkie linki</h4>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.path">
              <RouterLink
                :to="link.path"
                class="text-text-secondary hover:text-primary transition-colors text-sm"
              >
                {{ link.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-text-primary mb-4">Kontakt</h4>
          <ul class="space-y-2 text-text-secondary text-sm">
            <li>Email: kontakt@omiko.pl</li>
            <li>Tel: +48 123 456 789</li>
            <li>Adres: ul. Przykładowa 1, Warszawa</li>
          </ul>
        </div>
      </div>

      <div class="mt-8 pt-8 border-t border-gray-200 text-center text-text-secondary text-sm">
        <p>&copy; {{ currentYear }} OMIKO. Wszelkie prawa zastrzeżone.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const currentYear = computed(() => new Date().getFullYear())

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'O nas', path: '/about' },
  { name: 'Usługi', path: '/services' },
  { name: 'Kontakt', path: '/contact' }
]
</script>
