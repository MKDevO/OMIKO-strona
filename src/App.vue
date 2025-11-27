<template>
  <div class="relative min-h-screen bg-background">
    <!-- Gradient Background Elements -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <!-- Top Left Gradient Orb -->
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-primary/8 to-secondary/8 rounded-full blur-3xl"></div>

      <!-- Top Right Gradient Orb -->
      <div class="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-bl from-secondary/10 to-primary/5 rounded-full blur-3xl"></div>

      <!-- Middle Left Gradient Orb -->
      <div class="absolute top-1/3 -left-32 w-72 h-72 bg-gradient-to-tr from-primary/6 to-secondary/6 rounded-full blur-3xl"></div>

      <!-- Bottom Right Gradient Orb -->
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-secondary/8 to-primary/8 rounded-full blur-3xl"></div>

      <!-- Center Subtle Glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/3 via-secondary/2 to-transparent rounded-full blur-3xl"></div>
    </div>

    <RouterView />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>
