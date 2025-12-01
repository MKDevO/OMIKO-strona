<template>
  <MainLayout>
    <!-- Mobile Quick Contact Modal -->
    <div
      v-if="showMobileContactModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 lg:hidden"
      @click.self="showMobileContactModal = false"
    >
      <div class="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in">
        <h2 class="text-2xl font-bold text-text-primary mb-2 text-center">
          Szybki kontakt
        </h2>
        <p class="text-text-secondary text-center mb-6">
          Wybierz sposób kontaktu
        </p>

        <div class="space-y-3">
          <!-- WhatsApp Button -->
          <a
            :href="`https://wa.me/${companyInfo.phone.replace(/\s/g, '')}?text=Cześć! Chciałbym porozmawiać o współpracy.`"
            class="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            @click="showMobileContactModal = false"
          >
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            WhatsApp
          </a>

          <!-- Phone Call Button -->
          <a
            :href="`tel:${companyInfo.phone.replace(/\s/g, '')}`"
            class="flex items-center justify-center gap-3 w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            @click="showMobileContactModal = false"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            Zadzwoń teraz
          </a>

          <!-- Close Button -->
          <button
            @click="showMobileContactModal = false"
            class="w-full text-text-secondary hover:text-text-primary font-medium py-3 px-6 rounded-xl transition-colors"
          >
            Wypełnij formularz
          </button>
        </div>
      </div>
    </div>

    <div class="bg-primary text-white py-16">
      <div class="container mx-auto px-6">
        <h1 class="text-4xl md:text-5xl font-bold text-center">
          Kontakt
        </h1>
        <p class="text-center text-white/90 mt-4">Skontaktuj się z nami</p>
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
                label="Imię i nazwisko lub Firma"
                placeholder="Kim jesteś?"
                required
                :error="errors.name"
              />

              <Input
                v-model="formData.email"
                type="email"
                label="Adres email do kontaktu"
                placeholder="twoj.adres@gmail.com"
                required
                :error="errors.email"
              />

              <Input
                v-model="formData.phone"
                type="tel"
                label="Numer telefonu jeśli wolisz bardziej bezpośredni kontakt"
                placeholder="+48 123 456 789"
                :error="errors.phone"
              />

              <div>
                <label class="block text-sm font-medium text-text-primary mb-2">
                  Krótka wiadomość <span class="text-error">*</span>
                </label>
                <textarea
                  v-model="formData.message"
                  rows="5"
                  required
                  placeholder="Opisz krótko swoją potrzebę..."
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

            <div class="flex flex-col gap-4">
              <!-- WhatsApp - First on mobile, Last on desktop -->
              <div class="flex items-start order-1 lg:order-3">
                <svg class="w-6 h-6 text-[#25D366] mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <div>
                  <p class="font-semibold text-text-primary">WhatsApp</p>
                  <a
                    :href="`https://wa.me/${companyInfo.phone.replace(/\s/g, '')}?text=Cześć! Chciałbym porozmawiać o współpracy.`"
                    target="_blank"
                    class="text-[#25D366] hover:text-[#20BD5A] flex items-center gap-1"
                  >
                    {{ companyInfo.phone }}
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>
                </div>
              </div>

              <!-- Email - Second on mobile, First on desktop -->
              <div class="flex items-start order-2 lg:order-1">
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

              <!-- Phone - Third on mobile, Second on desktop -->
              <div class="flex items-start order-3 lg:order-2">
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
            </div>
          </Card>

          <Card variant="elevated">
            <template #header>
              <h3 class="text-xl font-bold text-primary">
                Godziny pracy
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
import { ref, reactive, onMounted } from 'vue'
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

// Mobile contact modal
const showMobileContactModal = ref(false)

// Show modal on mobile devices when component mounts
onMounted(() => {
  const isMobile = window.innerWidth < 1024 // lg breakpoint
  if (isMobile) {
    showMobileContactModal.value = true
  }
})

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

<style scoped>
.animate-in {
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
