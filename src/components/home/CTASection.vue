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
              Daj znać !
            </h2>
            <p class="text-lg text-white/90">
              Co możemy zrobić, aby pomóc Twojej firmie osiągać jeszcze lepsze wyniki?
            </p>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 sm:justify-end animate-on-scroll opacity-0 transition-all duration-700" style="animation-delay: 0.1s">
            <Button
              variant="outline"
              size="lg"
              @click="$router.push('/contact')"
              class="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-white/90 hover:scale-105 border-white shadow-lg transition-all duration-200"
            >
              <span>Przejdź do kontaktu</span>
              <ArrowRight :size="20" />
            </Button>
            <a href="tel:+48608746748">
              <Button
                variant="outline"
                size="lg"
                class="inline-flex items-center justify-center gap-2 bg-white/10 text-white hover:bg-white/20 hover:scale-105 border-white/30 backdrop-blur-sm transition-all duration-200"
              >
                <span>Zadzwoń już teraz</span>
                <Phone :size="20" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { ArrowRight, Phone } from 'lucide-vue-next'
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
