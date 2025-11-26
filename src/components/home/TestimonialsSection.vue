<template>
  <section class="py-16 sm:py-24">
    <div class="container mx-auto px-6">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

      <div class="max-w-3xl mx-auto text-center mb-12 animate-on-scroll opacity-0 transition-all duration-700">
        <h2 class="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight mb-4">
          Co mówią nasi klienci
        </h2>
        <p class="text-lg text-text-secondary">
          Dołącz do setek zadowolonych firm, które osiągnęły sukces z OMIKO
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <Card
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.author"
          variant="elevated"
          class="animate-on-scroll opacity-0 transition-all duration-700"
          :style="`animation-delay: ${0.1 * (index + 1)}s`"
        >
          <div class="flex items-center gap-1 mb-4">
            <svg
              v-for="star in 5"
              :key="star"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="text-yellow-500"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>

          <p class="text-text-secondary mb-6 italic">
            "{{ testimonial.quote }}"
          </p>

          <div class="flex items-center gap-3 pt-4 border-t border-gray-200">
            <div class="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold">
              {{ testimonial.author.charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-semibold text-text-primary">{{ testimonial.author }}</p>
              <p class="text-xs text-text-secondary">{{ testimonial.role }}, {{ testimonial.company }}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import Card from '@/components/ui/Card.vue'

const testimonials = [
  {
    quote: 'OMIKO pomogło nam zwiększyć efektywność operacyjną o 40%. Ich zespół jest profesjonalny i zawsze gotowy do pomocy.',
    author: 'Anna Kowalska',
    role: 'CEO',
    company: 'TechStart'
  },
  {
    quote: 'Dzięki wdrożeniu rozwiązań OMIKO zaoszczędziliśmy znaczące środki i czas. To była najlepsza inwestycja w tym roku.',
    author: 'Piotr Nowak',
    role: 'Dyrektor Operacyjny',
    company: 'InnovateCorp'
  },
  {
    quote: 'Kompleksowe podejście i indywidualne wsparcie sprawiły, że nasza transformacja cyfrowa przebiegła bezproblemowo.',
    author: 'Maria Wiśniewska',
    role: 'COO',
    company: 'FutureGroup'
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
