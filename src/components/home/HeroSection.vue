<template>
  <section class="sm:px-6 lg:px-8 sm:py-12 lg:py-5 grid lg:grid-cols-2 lg:gap-12 max-w-7xl mr-auto ml-auto  pt-1 sm:pt-8 pr-4 pb-8 pl-4 gap-x-8 gap-y-8 items-center overflow-hidden">
    <div class="relative">
      <div class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium font-sans bg-gray-100 text-text-secondary border border-gray-300">
        ⚡ Automatyzacja dla twojej firmy
      </div>

      <h1 class="font-bold leading-tight md:text-5xl sm:text-5xl lg:text-7xl text-3xl tracking-tighter mt-5 text-text-primary">
        Nie trać czasu na powtarzalne czynności...
      </h1>

      <p class="sm:mt-5 sm:text-base lg:text-lg text-sm font-normal mt-5 text-text-secondary">
    Automatyzujemy  procesy w Twoim biznesie od wiadomości SMS/Email, publikacje w social mediach po inteligentne zarządzanie 
rezerwacjami i relacjami.</p>

      <div class="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">
        <div class="flex-1 sm:min-w-[260px]">
          <label for="email" class="sr-only font-sans">
            Email address
          </label>
          <div class="relative">
            <input
              id="email"
              type="email"
              placeholder="Wprowadź email do kontaktu"
              class="w-full placeholder-gray-400 focus:ring-2 focus:ring-primary/60 focus:outline-none px-4 h-11 sm:h-12 rounded-xl font-normal text-sm border border-gray-300 text-text-primary bg-gray-50"
            />
            <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-secondary">
              <Mail class="h-4 w-4" />
            </div>
          </div>
        </div>
        <button class="inline-flex sm:h-12 shadow-primary/30 hover:opacity-90 transition border border-transparent text-sm font-semibold tracking-tight bg-gradient-to-r from-primary to-secondary h-11 rounded-xl pr-5 pl-5 shadow-lg items-center justify-center text-white">
          Jestem zainteresowany
          <ArrowRight class="ml-2 h-4 w-4" />
        </button>
      </div>

      <div class="mt-5 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-5 text-xs sm:text-sm">
        <div class="inline-flex items-center gap-2 font-sans text-text-secondary">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-gray-100">
            <ShieldCheck class="h-4 w-4" />
          </span>
          Szybki zwrot z inwestycji
        </div>
        <div class="inline-flex items-center gap-2 font-sans text-text-secondary">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-gray-100">
            <Sparkles class="h-4 w-4" />
          </span>
          Social Media
        </div>
        <div class="inline-flex items-center gap-2 font-sans text-text-secondary">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-gray-100">
            <Zap class="h-4 w-4" />
          </span>
          Automat SMS/Email
        </div>
      </div>

      <div class="sm:mt-8 flex flex-wrap gap-3 mt-8 gap-x-3 gap-y-3 items-center">
        <div class="inline-block group relative">
          <button @click="$router.push('/contact')" class="group inline-flex min-w-[120px] cursor-pointer transition-all duration-1000 ease-out hover:-translate-y-[3px] hover:scale-110 border border-gray-300 text-xs font-semibold tracking-tight rounded-full pt-3 pr-4 pb-3 pl-4 relative backdrop-blur-xl items-center justify-center hover:text-text-primary text-text-secondary bg-blue-100">
            <span class="z-10 text-sm font-medium rounded-full mr-2 relative">Umów się na darmowe spotkanie</span>
            <ArrowRight class="w-4 h-4" />
          </button>
          <span
            class="pointer-events-none absolute -bottom-3 left-1/2 z-0 h-6 w-44 -translate-x-1/2 rounded-full opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 bg-gradient-radial from-white/55 via-white/28 to-transparent blur-xl"
            aria-hidden="true"
          ></span>
        </div>
        <!-- <a
          href="#"
          class="inline-flex items-center gap-2 transition border border-gray-300 text-sm font-medium h-10 rounded-full pr-4 pl-4 hover:bg-gray-200 text-text-secondary bg-gray-100"
        >
          App Store
          <Play class="w-4 h-4" />
        </a> -->
      </div>
    </div>

  <div class="lg:mt-0 mt-8 relative">
      <div class="absolute left-1/2 -translate-x-1/2 lg:left-10 lg:translate-x-0 bottom-0 lg:top-20 h-[500px] w-[500px] bg-gradient-to-br from-primary/20 to-secondary/20 blur-2xl rounded-full pointer-events-none"></div>

      <div class="relative mx-auto max-w-[340px] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[1000px] h-[400px] sm:h-[650px] md:h-[500px] lg:h-[600px] overflow-visible">

        <!-- Left Device: Phone (rotated left) - Smallest -->
        <div class="absolute -translate-x-20 sm:left-40 md:left-20 md:-translate-x-1/3 lg:left-10 top-16 sm:top-20 md:top-24 lg:top-20 -rotate-6 z-10 sm:z-20 md:z-10">
          <img
            :src="phone"
            alt="Left Phone Screen"
            class="w-full h-auto sm:h-[400px] sm:w-[250px] md:h-[400px] md:w-[250px] lg:w-52 sm:h-64  lg:h-96 object-cover sm:rounded-3xl lg:rounded-[28px]"
          />
        </div>

        <!-- Center Device: Tablet (front, rotated right) - Medium -->
        <div class="absolute transform translate-x-14 md:right-10 md:translate-x-1/4 sm:right-20 lg:translate-x-1/2 lg:right-20 top-32 sm:top-12 lg:top-16 rotate-6 z-20 sm:z-20 md:z-20 lg:z-20">
          <img
            :src="ipad"
            alt="Center Tablet Screen"
            class="  md:h-[500px] md:w-[400px] lg:h-[500px] lg:w-[400px] sm:w-[450px] sm:h-[450px] object-contain lg:rounded-[32px]"
          />
        </div>

        <!-- Right Device: Desktop/Monitor - Largest -->
        <div class="absolute sm:right-0 md:right-10 lg:right-0 top-0 sm:top-18 md:top-32 lg:top-28 z-0 sm:z-10 overflow-visible">
          <img
            :src="screen"
            alt="Right Desktop Monitor"
            class="w-[550px] h-[300px] lg:w-[550px] lg:h-[400px] sm:h-[400px] md:h-[400px] md:w-[800px] object-cover"/>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// --- 1. CORE TECHNOLOGY STACK: Vue 3 (Composition API) ---
// --- 2. ARCHITECTURE AND METHODOLOGY: Component-Based Architecture (CBA) ---

import phone from '@/assets/wakeside-iphone.svg'
import ipad from '@/assets/aplikacja-tablet.svg'
import dashboard from '@/assets/dashboard.svg'
import screen from '@/assets/screen.svg'

import {
  ArrowRight,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
  Play,
} from "lucide-vue-next"
// Removed unused icons (Bell, Search, Wifi, etc.) since the phone components are now placeholders.
</script>

<style scoped>
/* --- 3. STYLING BLUEPRINT: Styling must be confined exclusively to Tailwind classes. Raw CSS minimized. --- */
</style>