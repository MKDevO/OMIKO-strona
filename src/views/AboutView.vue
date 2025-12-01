<template>
  <MainLayout>
    <!-- Main Content Section -->
    <section class="">
          <!-- Location Section with Map -->
    <div class="bg-surface pb-6 sm:pb-8">
      <div class="container mx-auto px-6">
        <div class="max-w-6xl mx-auto">
                      <div class="w-full h-auto justify-items-center">
              <img
                  :src="logo"
                  alt="Logo"
                  class="w-[100px] h-[100px] sm:w-[200px] sm:h-[200px] md:h-[300px] md:w-[300px] lg:w-[200px] lg:h-[150px] object-cover"
                />
            </div>
          <div class="flex justify-center">
            <div class="text-center mb-4 sm:mb-16 animate-on-scroll opacity-0">
              <p class="text-base sm:text-lg md:text-xl text-text-secondary">
                Lokalna firma oferująca rozwiązania cyfrowe dla biznesów
              </p>
            </div>
          </div>

          <!-- Google Maps -->
          <div class="animate-on-scroll opacity-0 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d146971.82469486598!2d14.470166644531248!3d53.43578959999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47aa09338708b2ff%3A0x421b5c03d1b06b0!2sSzczecin!5e0!3m2!1spl!2spl!4v1234567890123!5m2!1spl!2spl"
              width="100%"
              height="450"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Mapa Szczecina"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <!-- About Section -->
          <div class="mb-16 mt-16 animate-on-scroll opacity-0">

            <div class="space-y-4 text-lg text-text-secondary leading-relaxed">
              <p>
                OMIKO to jednoosobowa firma specjalizująca się w tworzeniu rozwiązań cyfrowych dla małych i średnich przedsiębiorstw w Szczecinie.
              </p>
              <p>
                Oferuję kompleksowe usługi - od projektu, przez wdrożenie, po bieżące utrzymanie i wsparcie techniczne.
              </p>
              <p>
                Każdy projekt realizuję osobiście co oznacza bezpośredni kontakt i pełne zaangażowanie na każdym etapie współpracy.
              </p>
            </div>
          </div>

          <!-- Separator -->
          <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

          <!-- What We Do -->
          <div class="mb-16">
            <h2 class="text-2xl sm:text-3xl font-bold text-text-primary mb-8 animate-on-scroll opacity-0">
              Oferta
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <!-- Service Card 1 -->
              <Card
                variant="elevated"
                class="animate-on-scroll opacity-0"
                style="animation-delay: 0.1s"
              >
                <div class="mb-4">
                  <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Globe :size="24" class="text-primary" />
                  </div>
                </div>
                <h3 class="text-xl font-bold text-text-primary mb-3">
                  Strony internetowe
                </h3>
                <p class="text-text-secondary leading-relaxed">
                  Tworzenie responsywnych stron firmowych dostosowanych do potrzeb Twojego biznesu.
                </p>
              </Card>

              <!-- Service Card 2 -->
              <Card
                variant="elevated"
                class="animate-on-scroll opacity-0"
                style="animation-delay: 0.2s"
              >
                <div class="mb-4">
                  <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Zap :size="24" class="text-primary" />
                  </div>
                </div>
                <h3 class="text-xl font-bold text-text-primary mb-3">
                  Automatyzacja
                </h3>
                <p class="text-text-secondary leading-relaxed">
                  Automatyzacja procesów biznesowych: wysyłka wiadomości, publikacje w mediach społecznościowych, zarządzanie rezerwacjami.
                </p>
              </Card>

              <!-- Service Card 3 -->
              <Card
                variant="elevated"
                class="animate-on-scroll opacity-0"
                style="animation-delay: 0.3s"
              >
                <div class="mb-4">
                  <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Settings :size="24" class="text-primary" />
                  </div>
                </div>
                <h3 class="text-xl font-bold text-text-primary mb-3">
                  Utrzymanie i wsparcie
                </h3>
                <p class="text-text-secondary leading-relaxed">
                  Bieżące utrzymanie, aktualizacje, monitoring i wsparcie techniczne dla Twoich rozwiązań.
                </p>
              </Card>

              <!-- Service Card 4 -->
              <Card
                variant="elevated"
                class="animate-on-scroll opacity-0"
                style="animation-delay: 0.4s"
              >
                <div class="mb-4">
                  <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Code2 :size="24" class="text-primary" />
                  </div>
                </div>
                <h3 class="text-xl font-bold text-text-primary mb-3">
                  Aplikacje dedykowane
                </h3>
                <p class="text-text-secondary leading-relaxed">
                  Rozwiązania dostosowane do specyficznych potrzeb Twojej firmy.
                </p>
              </Card>
            </div>
          </div>

          <!-- Separator -->
          <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

          <!-- Work Approach -->
          <div class="mb-16 animate-on-scroll opacity-0">
            <h2 class="text-2xl sm:text-3xl font-bold text-text-primary mb-6">
              Sposób pracy
            </h2>
            <div class="bg-surface rounded-xl p-8">
              <ul class="space-y-4">
                <li class="flex items-start">
                  <Check class="w-6 h-6 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <span class="font-semibold text-text-primary">Bezpośredni kontakt</span>
                    <span class="text-text-secondary"> - od pierwszej rozmowy do wdrożenia</span>
                  </div>
                </li>
                <li class="flex items-start">
                  <Check class="w-6 h-6 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <span class="font-semibold text-text-primary">Osobiste zaangażowanie</span>
                    <span class="text-text-secondary"> - każdy projekt prowadzony osobiście</span>
                  </div>
                </li>
                <li class="flex items-start">
                  <Check class="w-6 h-6 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <span class="font-semibold text-text-primary">Długoterminowa współpraca</span>
                    <span class="text-text-secondary"> - wsparcie po wdrożeniu jako standard</span>
                  </div>
                </li>
                <li class="flex items-start">
                  <Check class="w-6 h-6 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <span class="font-semibold text-text-primary">Przejrzyste warunki</span>
                    <span class="text-text-secondary"> - jasne ceny i zakres współpracy</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <!-- CTA Section -->
          <div class="text-center animate-on-scroll opacity-0 mb-16">
            <div class="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 sm:p-12 border border-primary/10">
              <h2 class="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
                Porozmawiajmy o Twoim projekcie
              </h2>
              <p class="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
                Skontaktuj się, aby omówić jak mogę pomóc w rozwoju Twojego biznesu.
              </p>
              <div class="flex justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  @click="$router.push('/contact')"
                  class="px-8 py-4 text-lg"
                >
                  <span>Umów konsultację</span>
                  <ArrowRight class="ml-2" :size="24" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import logo from '@/assets/logo_transparent.svg'
import { onMounted } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import {
  Globe,
  Zap,
  Settings,
  Code2,
  Check,
  ArrowRight,
  Image
} from 'lucide-vue-next'

// Scroll animations
onMounted(() => {
  const elements = document.querySelectorAll('.animate-on-scroll')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in')
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -10% 0px'
  })

  elements.forEach((el) => observer.observe(el))
})
</script>

<style scoped>
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.animate-on-scroll.animate-in {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
</style>
