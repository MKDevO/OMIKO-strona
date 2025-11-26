<template>
  <MainLayout>
    <div class="bg-primary text-white py-16">
      <div class="container mx-auto px-6">
        <h1 class="text-4xl md:text-5xl font-bold text-center">
          Nasze usługi
        </h1>
        <p class="text-xl text-center mt-4 text-gray-100">
          Kompleksowe rozwiązania dla Twojego biznesu
        </p>
      </div>
    </div>

    <div class="container mx-auto px-6 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <Card
          v-for="service in services"
          :key="service.id"
          variant="elevated"
          hoverable
        >
          <template #header>
            <h2 class="text-2xl font-bold text-primary">
              {{ service.title }}
            </h2>
          </template>

          <p class="text-text-secondary mb-6">
            {{ service.description }}
          </p>

          <ul class="space-y-2 mb-6">
            <li class="flex items-start text-text-secondary">
              <svg class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              Indywidualne podejście do klienta
            </li>
            <li class="flex items-start text-text-secondary">
              <svg class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              Doświadczony zespół ekspertów
            </li>
            <li class="flex items-start text-text-secondary">
              <svg class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              Sprawdzone metody i narzędzia
            </li>
          </ul>

          <template #footer>
            <Button
              variant="primary"
              class="w-full"
              @click="$router.push('/contact')"
            >
              Zapytaj o usługę
            </Button>
          </template>
        </Card>
      </div>

      <div class="mt-16 bg-surface rounded-lg p-8 max-w-3xl mx-auto text-center">
        <h2 class="text-2xl font-bold text-text-primary mb-4">
          Nie znalazłeś tego, czego szukasz?
        </h2>
        <p class="text-text-secondary mb-6">
          Skontaktuj się z nami, a wspólnie znajdziemy najlepsze rozwiązanie dla Twojej firmy.
        </p>
        <Button
          variant="primary"
          size="lg"
          @click="$router.push('/contact')"
        >
          Skontaktuj się z nami
        </Button>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useContentStore } from '@/stores/content'
import MainLayout from '@/components/layout/MainLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'

const contentStore = useContentStore()
const { services } = storeToRefs(contentStore)
</script>
