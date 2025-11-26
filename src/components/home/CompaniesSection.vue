<template>
  <section class="py-16 sm:py-20 overflow-hidden">
    <div class="container mx-auto px-6">
      <div class="text-center mb-12">
        <p class="text-xs font-medium text-text-secondary uppercase tracking-wide">Zaufali nam</p>
      </div>

      <div class="relative" style="mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent)">
        <div class="flex animate-scroll gap-16 items-center">
          <div v-for="(company, index) in [...companies, ...companies]" :key="`company-${index}`" class="flex-shrink-0">
            <span class="text-xl font-medium text-text-secondary hover:text-text-primary transition-colors duration-300">
              {{ company }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const companies = [
  'TechCorp',
  'InnovateLab',
  'FutureWorks',
  'DataStream',
  'CloudSync',
  'SmartBiz',
  'ProConsult'
]
</script>

<style scoped>
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll {
  animation: scroll 30s linear infinite;
  width: max-content;
}

.animate-scroll:hover {
  animation-play-state: paused;
}
</style>
