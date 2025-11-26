<template>
  <section class="py-16 sm:py-24">
    <div class="container mx-auto px-6">
      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-16"></div>

      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/90 to-secondary/90 p-8 sm:p-12 lg:p-16 shadow-2xl">
        <div class="absolute -top-24 -right-24 h-96 w-96 bg-white/10 blur-3xl rounded-full"></div>
        <div class="absolute -bottom-24 -left-24 h-96 w-96 bg-white/10 blur-3xl rounded-full"></div>

        <div class="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
          <div class="animate-on-scroll opacity-0 transition-all duration-700">
            <h2 class="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              Gotowy, aby przekształcić swoją firmę?
            </h2>
            <p class="text-lg text-white/90">
              Dołącz do setek firm, które już osiągnęły sukces z OMIKO. Zacznij swoją transformację już dziś.
            </p>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 sm:justify-end animate-on-scroll opacity-0 transition-all duration-700" style="animation-delay: 0.1s">
            <Button
              variant="outline"
              size="lg"
              class="bg-white text-primary hover:bg-white/90 border-white shadow-lg"
            >
              Utwórz konto
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ml-2">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </Button>
            <Button
              variant="outline"
              size="lg"
              class="bg-white/10 text-white hover:bg-white/20 border-white/30 backdrop-blur-sm"
            >
              Porozmawiaj z ekspertem
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ml-2">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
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
