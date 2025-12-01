<template>
  <section class="py-16 sm:py-24">
    <div class="container mx-auto px-6">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

      <div class="text-center mb-12 animate-on-scroll opacity-0 transition-all duration-700">
        <h2 class="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight mb-4">
          Proste, przejrzyste ceny
        </h2>
        <p class="text-lg text-text-secondary">
          Jasna oferta bez ukrytych kosztów
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Free Implementation -->
          <Card
            class="flex flex-col relative animate-on-scroll opacity-0 transition-all duration-700 border-2 border-success/20"
            style="animation-delay: 0.15s"
          >
            <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-success to-success/80 text-white text-xs font-semibold shadow-lg">
              Wdrożenie
            </div>

            <template #header>
              <div class="text-center pt-4">
                <h3 class="text-2xl font-bold text-text-primary mb-2">Implementacja</h3>
              </div>
            </template>

            <div class="flex-1 text-center">
              <div class="mb-6">
                <div class="flex items-end justify-center gap-2">
                  <span class="text-6xl font-bold text-success">od 1000</span>
                  <span class="font-bold text-text-secondary mb-3 text-xl">ZŁ</span>
                </div>
                <p class="text-sm text-text-secondary mt-2">Niskie koszty początkowe</p>
              </div>

              <ul class="space-y-3 text-left">
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-success/10 text-success">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Pełna funkcjonalność</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-success/10 text-success">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Import danych</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-success/10 text-success">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Szkolenie zespołu</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-success/10 text-success">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Brak limitu użytkowników</span>
                </li>
              </ul>
            </div>
          </Card>

          <!-- Monthly Maintenance -->
          <Card
            variant="elevated"
            class="flex flex-col relative animate-on-scroll opacity-0 transition-all duration-700 border-2 border-primary/20"
            style="animation-delay: 0.3s"
          >
            <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold shadow-lg">
              Miesięczny abonament
            </div>

            <template #header>
              <div class="text-center pt-4">
                <h3 class="text-2xl font-bold text-text-primary mb-2">Utrzymanie i wsparcie</h3>
              </div>
            </template>

            <div class="flex-1 text-center">
              <div class="mb-6">
                <div class="flex items-end justify-center sm:gap-2">
                  <span class="text-6xl font-bold text-primary">od 100</span>
                  <span class="font-bold text-text-secondary mb-3 text-xl">ZŁ/mies</span>
                </div>
                <p class="text-sm text-text-secondary mt-2">Pełne wsparcie techniczne</p>
              </div>

              <ul class="space-y-3 text-left">
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-primary/10 text-primary">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Monitoring i aktualizacje systemu</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-primary/10 text-primary">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Wsparcie techniczne w godzinach pracy</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-primary/10 text-primary">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Optymalizacja wydajności</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0 bg-primary/10 text-primary">
                    <Check :size="16" />
                  </span>
                  <span class="text-sm text-text-primary">Raporty i analiza danych</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>

        <!-- CTA Button -->
        <div class="mt-12 text-center animate-on-scroll opacity-0 transition-all duration-700" style="animation-delay: 0.45s">
          <Button
            variant="primary"
            size="lg"
            @click="$router.push('/contact')"
            class="inline-flex items-center gap-2 px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <span>Umów bezpłatną konsultację</span>
            <ArrowRight :size="20" />
          </Button>
          <p class="mt-4 text-sm text-text-secondary">
            Bez zobowiązań • Darmowa konsultacja • Odpowiedź w 24h
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { Check, ArrowRight } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'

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
}

.animate-on-scroll.animate-in {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
</style>
