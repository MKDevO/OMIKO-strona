<template>
  <MainLayout>
    <HeroSection />
    <CompaniesSection />
    <FeaturesSection />
    <TestimonialsSection />
    <PricingSection />
    <CTASection />
  </MainLayout>
</template>

<script setup>
import MainLayout from '@/components/layout/MainLayout.vue'
import HeroSection from '@/components/home/HeroSection.vue'
// import CompaniesSection from '@/components/home/CompaniesSection.vue'
import FeaturesSection from '@/components/home/FeaturesSection.vue'
// import TestimonialsSection from '@/components/home/TestimonialsSection.vue'
import PricingSection from '@/components/home/PricingSection.vue'
import CTASection from '@/components/home/CTASection.vue'
</script>
