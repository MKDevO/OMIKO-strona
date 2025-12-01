<template>
  <section id="solutions" class="py-16 sm:py-24">
    <div class="container mx-auto px-6">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

      <div class="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-all duration-700">
        <h2 class="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight mb-4">
          Nasze rozwiązania
        </h2>
        <p class="text-lg text-text-secondary">
          Kompleksowe narzędzia biznesowe zaprojektowane z myślą o nowoczesnych firmach
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card
          v-for="(feature, index) in features"
          :key="feature.title"
          variant="elevated"
          hoverable
          :class="[
            'animate-on-scroll opacity-0 transition-all duration-700 cursor-pointer',
            feature.highlighted ? 'ring-2 ring-orange-500 bg-gradient-to-br from-orange-50 to-white' : ''
          ]"
          :style="`animation-delay: ${0.1 * (index + 1)}s`"
          @click="scrollToService(feature.id)"
        >
          <div class="mb-4 relative">
            <span :class="[
              'inline-flex h-12 w-12 items-center justify-center rounded-xl text-white',
              feature.highlighted
                ? 'bg-gradient-to-br from-orange-500 to-orange-600'
                : 'bg-gradient-to-br from-primary to-secondary'
            ]">
              <component :is="feature.icon" :size="24" />
            </span>
            <span v-if="feature.highlighted" class="absolute -top-2 -right-2 flex h-6 w-6">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-6 w-6 bg-orange-500 items-center justify-center text-white text-xs font-bold">⭐</span>
            </span>
          </div>
          <h3 class="text-xl font-semibold text-text-primary mb-3">
            {{ feature.title }}
          </h3>
          <p class="text-text-secondary">
            {{ feature.description }}
          </p>
          <div v-if="feature.highlighted" class="mt-4 inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full">
            Podstawa naszej oferty
          </div>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import Card from '@/components/ui/Card.vue'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  Globe,
  ShoppingCart,
  Zap,
  Box,
  Headphones,
  TrendingUp
} from 'lucide-vue-next'

const router = useRouter()

const features = [
  {
    id: 'websites',
    title: 'Strony Internetowe',
    description: 'Profesjonalne strony www dostosowane do Twoich potrzeb biznesowych',
    icon: Globe,
    highlighted: false
  },
  {
    id: 'automation',
    title: 'Automatyzacja Procesów',
    description: 'Usprawnienie operacji biznesowych poprzez inteligentną automatyzację',
    icon: Zap,
    highlighted: false
  },
  {
    id: 'custom-systems',
    title: 'Aplikacje Dedykowane',
    description: 'Dedykowane rozwiązania IT dopasowane do Twojej specyfiki',
    icon: Box,
    highlighted: false
  },
    {
    id: 'ecommerce',
    title: 'Sklepy Internetowe',
    description: 'Sklepy online z zaawansowanymi funkcjami sprzedażowymi',
    icon: ShoppingCart,
    highlighted: false
  },
  {
    id: 'saas-support',
    title: 'Utrzymanie i Wsparcie',
    description: 'Kompleksowe obsługa i hosting twoich aplikacji',
    icon: Headphones,
    highlighted: true
  },
  {
    id: 'consulting-seo',
    title: 'Konsulting & SEO',
    description: 'Strategia wzrostu i pozycjonowanie w wyszukiwarkach',
    icon: TrendingUp,
    highlighted: false
  }
]

const scrollToService = (serviceId) => {
  // Navigate to services page with hash
  router.push({ path: '/services', hash: `#${serviceId}` })
}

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
