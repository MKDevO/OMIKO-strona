<template>
  <section class="py-16 sm:py-24">
    <div class="container mx-auto px-6">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

      <div class="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-all duration-700">
        <h2 class="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight mb-4">
          Funkcje stworzone dla Twojego sukcesu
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
          class="animate-on-scroll opacity-0 transition-all duration-700"
          :style="`animation-delay: ${0.1 * (index + 1)}s`"
        >
          <div class="mb-4">
            <span class="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <component :is="feature.icon" />
            </span>
          </div>
          <h3 class="text-xl font-semibold text-text-primary mb-3">
            {{ feature.title }}
          </h3>
          <p class="text-text-secondary">
            {{ feature.description }}
          </p>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import Card from '@/components/ui/Card.vue'
import { h, onMounted } from 'vue'

const features = [
  {
    title: 'Konsulting biznesowy',
    description: 'Doradztwo strategiczne oparte na analizie danych i najlepszych praktykach branżowych',
    icon: () => h('svg', {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, [
      h('path', { d: 'M20 7h-9' }),
      h('path', { d: 'M14 17H5' }),
      h('circle', { cx: '17', cy: '17', r: '3' }),
      h('circle', { cx: '7', cy: '7', r: '3' })
    ])
  },
  {
    title: 'Analiza rynku',
    description: 'Szczegółowe raporty rynkowe i analiza konkurencji wspierająca decyzje biznesowe',
    icon: () => h('svg', {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, [
      h('path', { d: 'M3 3v16a2 2 0 0 0 2 2h16' }),
      h('path', { d: 'M18 17V9' }),
      h('path', { d: 'M13 17V5' }),
      h('path', { d: 'M8 17v-3' })
    ])
  },
  {
    title: 'Optymalizacja procesów',
    description: 'Usprawnienie operacji biznesowych poprzez automatyzację i lean management',
    icon: () => h('svg', {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, [
      h('path', { d: 'M12 2v4' }),
      h('path', { d: 'm16.2 7.8 2.9-2.9' }),
      h('path', { d: 'M18 12h4' }),
      h('path', { d: 'm16.2 16.2 2.9 2.9' }),
      h('path', { d: 'M12 18v4' }),
      h('path', { d: 'm4.9 19.1 2.9-2.9' }),
      h('path', { d: 'M2 12h4' }),
      h('path', { d: 'm4.9 4.9 2.9 2.9' })
    ])
  },
  {
    title: 'Szkolenia dla zespołów',
    description: 'Programy rozwojowe dostosowane do potrzeb Twojej organizacji',
    icon: () => h('svg', {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, [
      h('path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }),
      h('circle', { cx: '9', cy: '7', r: '4' }),
      h('path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87' }),
      h('path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' })
    ])
  },
  {
    title: 'Wsparcie techniczne',
    description: 'Pomoc w implementacji i integracji nowych rozwiązań technologicznych',
    icon: () => h('svg', {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, [
      h('path', { d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' })
    ])
  },
  {
    title: 'Strategia rozwoju',
    description: 'Planowanie długoterminowe wspierające zrównoważony rozwój organizacji',
    icon: () => h('svg', {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, [
      h('path', { d: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z' }),
      h('path', { d: 'm12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z' }),
      h('path', { d: 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0' }),
      h('path', { d: 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5' })
    ])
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
