<template>
  <section class="py-16 sm:py-24">
    <div class="container mx-auto px-6">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div class="animate-on-scroll opacity-0 transition-all duration-700">
          <h2 class="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight mb-4">
            Proste, przejrzyste ceny
          </h2>
          <p class="text-lg text-text-secondary">
            Wybierz plan dopasowany do Twoich potrzeb
          </p>
        </div>

        <div class="animate-on-scroll opacity-0 transition-all duration-700" style="animation-delay: 0.1s">
          <div class="inline-flex items-center rounded-full bg-surface p-1 border border-gray-200">
            <button
              @click="billingPeriod = 'monthly'"
              :class="[
                'px-6 h-10 text-sm rounded-full font-medium transition-all',
                billingPeriod === 'monthly'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-text-secondary hover:text-text-primary'
              ]"
            >
              Miesięcznie
            </button>
            <button
              @click="billingPeriod = 'yearly'"
              :class="[
                'px-6 h-10 text-sm rounded-full font-medium transition-all',
                billingPeriod === 'yearly'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-text-secondary hover:text-text-primary'
              ]"
            >
              Rocznie
            </button>
          </div>
          <p v-if="billingPeriod === 'yearly'" class="mt-2 text-xs text-success text-right">
            Oszczędzasz do 20%
          </p>
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <Card
          v-for="(plan, index) in plans"
          :key="plan.name"
          :variant="plan.popular ? 'elevated' : 'default'"
          class="flex flex-col relative animate-on-scroll opacity-0 transition-all duration-700"
          :style="`animation-delay: ${0.15 * (index + 1)}s`"
        >
          <div v-if="plan.popular" class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold shadow-lg">
            Najpopularniejszy
          </div>

          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="text-2xl font-bold text-text-primary">{{ plan.name }}</h3>
              <span v-if="plan.badge" class="text-xs px-3 py-1 rounded-full bg-surface text-text-secondary border border-gray-200">
                {{ plan.badge }}
              </span>
            </div>
          </template>

          <div class="flex-1">
            <p class="text-text-secondary mb-6">{{ plan.description }}</p>

            <div class="mb-6">
              <div class="flex items-end gap-2">
                <span class="text-4xl font-bold text-text-primary">
                  {{ billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly }}
                </span>
                <span v-if="plan.priceMonthly !== 'Kontakt'" class="text-text-secondary mb-1">
                  PLN/{{ billingPeriod === 'monthly' ? 'mies' : 'rok' }}
                </span>
              </div>
              <p class="text-sm text-text-secondary mt-2">{{ plan.subtitle }}</p>
            </div>

            <ul class="space-y-4 mb-8">
              <li v-for="feature in plan.features" :key="feature.text" class="flex items-start gap-3">
                <span
                  :class="[
                    'inline-flex h-6 w-6 items-center justify-center rounded-lg flex-shrink-0',
                    feature.included ? 'bg-success/10 text-success' : 'bg-gray-100 text-text-secondary'
                  ]"
                >
                  <svg
                    v-if="feature.included"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                  <svg
                    v-else
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                  </svg>
                </span>
                <span class="text-sm text-text-primary">{{ feature.text }}</span>
              </li>
            </ul>
          </div>

          <template #footer>
            <Button
              :variant="plan.popular ? 'primary' : 'outline'"
              class="w-full"
              size="lg"
            >
              {{ plan.cta }}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ml-2">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </Button>
          </template>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'

const billingPeriod = ref('monthly')

const plans = [
  {
    name: 'Start',
    badge: 'Darmowy',
    description: 'Idealne dla małych firm i startupów',
    priceMonthly: '0',
    priceYearly: '0',
    subtitle: 'Podstawowe funkcje na start',
    cta: 'Rozpocznij za darmo',
    popular: false,
    features: [
      { text: 'Do 5 użytkowników', included: true },
      { text: 'Podstawowe raporty', included: true },
      { text: 'Email support', included: true },
      { text: 'Zaawansowana analityka', included: false },
      { text: 'Dedykowany opiekun', included: false }
    ]
  },
  {
    name: 'Biznes',
    badge: null,
    description: 'Dla rozwijających się firm',
    priceMonthly: '299',
    priceYearly: '2,990',
    subtitle: 'Rozszerzone możliwości',
    cta: 'Wybierz plan Biznes',
    popular: true,
    features: [
      { text: 'Do 25 użytkowników', included: true },
      { text: 'Zaawansowane raporty', included: true },
      { text: 'Wsparcie priorytetowe', included: true },
      { text: 'Zaawansowana analityka', included: true },
      { text: 'Integracje API', included: true }
    ]
  },
  {
    name: 'Enterprise',
    badge: 'Custom',
    description: 'Dla dużych organizacji',
    priceMonthly: 'Kontakt',
    priceYearly: 'Kontakt',
    subtitle: 'Rozwiązania na miarę',
    cta: 'Skontaktuj się',
    popular: false,
    features: [
      { text: 'Nieograniczona liczba użytkowników', included: true },
      { text: 'Dedykowany opiekun', included: true },
      { text: 'Wsparcie 24/7', included: true },
      { text: 'Custom integracje', included: true },
      { text: 'SLA agreement', included: true }
    ]
  }
]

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
