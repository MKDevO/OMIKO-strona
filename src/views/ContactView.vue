<template>
  <MainLayout>
    <div class="bg-primary text-white py-16">
      <div class="container mx-auto px-6">
        <h1 class="text-4xl md:text-5xl font-bold text-center">
          Kontakt
        </h1>
        <p class="text-xl text-center mt-4 text-gray-100">
          Skontaktuj się z nami
        </p>
      </div>
    </div>

    <div class="container mx-auto px-6 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <div>
          <Card variant="elevated">
            <template #header>
              <h2 class="text-2xl font-bold text-primary">
                Wyślij wiadomość
              </h2>
            </template>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <Input
                v-model="formData.name"
                label="Imię i nazwisko"
                placeholder="Jan Kowalski"
                required
                :error="errors.name"
              />

              <Input
                v-model="formData.email"
                type="email"
                label="Adres email"
                placeholder="jan.kowalski@example.com"
                required
                :error="errors.email"
              />

              <Input
                v-model="formData.phone"
                type="tel"
                label="Numer telefonu"
                placeholder="+48 123 456 789"
                :error="errors.phone"
              />

              <div>
                <label class="block text-sm font-medium text-text-primary mb-2">
                  Wiadomość <span class="text-error">*</span>
                </label>
                <textarea
                  v-model="formData.message"
                  rows="5"
                  required
                  placeholder="Opisz swoją potrzebę..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-primary focus:border-primary resize-none"
                  :class="{ 'border-error': errors.message }"
                />
                <p v-if="errors.message" class="mt-2 text-sm text-error">
                  {{ errors.message }}
                </p>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                class="w-full"
                :disabled="isSubmitting"
              >
                {{ isSubmitting ? 'Wysyłanie...' : 'Wyślij wiadomość' }}
              </Button>
            </form>
          </Card>
        </div>

        <div class="space-y-6">
          <Card variant="elevated">
            <template #header>
              <h2 class="text-2xl font-bold text-primary">
                Informacje kontaktowe
              </h2>
            </template>

            <div class="space-y-4">
              <div class="flex items-start">
                <svg class="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <div>
                  <p class="font-semibold text-text-primary">Email</p>
                  <a :href="`mailto:${companyInfo.email}`" class="text-primary hover:text-primary-dark">
                    {{ companyInfo.email }}
                  </a>
                </div>
              </div>

              <div class="flex items-start">
                <svg class="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <div>
                  <p class="font-semibold text-text-primary">Telefon</p>
                  <a :href="`tel:${companyInfo.phone.replace(/\s/g, '')}`" class="text-primary hover:text-primary-dark">
                    {{ companyInfo.phone }}
                  </a>
                </div>
              </div>

              <div class="flex items-start">
                <svg class="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <div>
                  <p class="font-semibold text-text-primary">Adres</p>
                  <p class="text-text-secondary">{{ companyInfo.address }}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card variant="elevated">
            <template #header>
              <h3 class="text-xl font-bold text-primary">
                Godziny otwarcia
              </h3>
            </template>

            <div class="space-y-2 text-text-secondary">
              <div class="flex justify-between">
                <span>Poniedziałek - Piątek:</span>
                <span class="font-semibold">9:00 - 17:00</span>
              </div>
              <div class="flex justify-between">
                <span>Sobota - Niedziela:</span>
                <span class="font-semibold">Zamknięte</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useContentStore } from '@/stores/content'
import { useUiStore } from '@/stores/ui'
import MainLayout from '@/components/layout/MainLayout.vue'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'

const contentStore = useContentStore()
const uiStore = useUiStore()
const { companyInfo } = storeToRefs(contentStore)

const formData = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const isSubmitting = ref(false)

const validateForm = () => {
  let isValid = true

  errors.name = ''
  errors.email = ''
  errors.phone = ''
  errors.message = ''

  if (!formData.name.trim()) {
    errors.name = 'Imię i nazwisko jest wymagane'
    isValid = false
  }

  if (!formData.email.trim()) {
    errors.email = 'Adres email jest wymagany'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Nieprawidłowy format adresu email'
    isValid = false
  }

  if (!formData.message.trim()) {
    errors.message = 'Wiadomość jest wymagana'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  setTimeout(() => {
    isSubmitting.value = false
    uiStore.showNotification('Wiadomość została wysłana pomyślnie!', 'success')

    formData.name = ''
    formData.email = ''
    formData.phone = ''
    formData.message = ''
  }, 1500)
}
</script>
