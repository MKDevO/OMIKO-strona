<template>
  <section class="sm:px-6 lg:px-8 sm:py-12 lg:py-20 grid lg:grid-cols-2 lg:gap-12 max-w-7xl mr-auto ml-auto pt-8 pr-4 pb-8 pl-4 gap-x-8 gap-y-8 items-center overflow-hidden">
    <div class="relative">
      <div class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium font-sans bg-gray-100 text-text-secondary border border-gray-300">
        <span class="inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-primary to-secondary"></span>
        Oszczędzaj od 10 do 15 godzin tygodniowo dzięki automatyzacji
      </div>

      <h1 class="leading-tight md:text-5xl sm:text-5xl lg:text-7xl text-3xl font-medium tracking-tighter mt-5 text-text-primary">
        Oszczędź 10-15 godzin tygodniowo na automatyzacji
      </h1>

      <p class="sm:mt-5 sm:text-base lg:text-lg text-sm font-normal mt-5 text-text-secondary">
        Experience seamless banking with unified card management, instant notifications, and intelligent automation.
        Build wealth with zero hidden charges and premium financial tools designed for modern life.
      </p>

      <div class="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">
        <div class="flex-1 sm:min-w-[260px]">
          <label for="email" class="sr-only font-sans">
            Email address
          </label>
          <div class="relative">
            <input
              id="email"
              type="email"
              placeholder="Enter your work email"
              class="w-full placeholder-gray-400 focus:ring-2 focus:ring-primary/60 focus:outline-none px-4 h-11 sm:h-12 rounded-xl font-normal text-sm border border-gray-300 text-text-primary bg-gray-50"
            />
            <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-secondary">
              <Mail class="h-4 w-4" />
            </div>
          </div>
        </div>
        <button class="inline-flex sm:h-12 shadow-primary/30 hover:opacity-90 transition border border-transparent text-sm font-semibold tracking-tight bg-gradient-to-r from-primary to-secondary h-11 rounded-xl pr-5 pl-5 shadow-lg items-center justify-center text-white">
          Start free trial
          <ArrowRight class="ml-2 h-4 w-4" />
        </button>
      </div>

      <div class="mt-5 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-5 text-xs sm:text-sm">
        <div class="inline-flex items-center gap-2 font-sans text-text-secondary">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-gray-100">
            <ShieldCheck class="h-4 w-4" />
          </span>
          Militarygrade security
        </div>
        <div class="inline-flex items-center gap-2 font-sans text-text-secondary">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-gray-100">
            <Sparkles class="h-4 w-4" />
          </span>
          Up to 5% rewards
        </div>
        <div class="inline-flex items-center gap-2 font-sans text-text-secondary">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-gray-100">
            <Zap class="h-4 w-4" />
          </span>
          Lightningfast payments
        </div>
      </div>

      <div class="sm:mt-8 flex flex-wrap gap-3 mt-8 gap-x-3 gap-y-3 items-center">
        <div class="inline-block group relative">
          <button class="group inline-flex min-w-[120px] cursor-pointer transition-all duration-1000 ease-out hover:-translate-y-[3px] hover:scale-110 border border-gray-300 text-xs font-semibold tracking-tight rounded-full pt-3 pr-4 pb-3 pl-4 relative backdrop-blur-xl items-center justify-center hover:text-text-primary text-text-secondary bg-gray-100">
            <span class="z-10 text-sm font-medium rounded-full mr-2 relative">Schedule a demo</span>
            <ArrowRight class="w-4 h-4" />
          </button>
          <span
            class="pointer-events-none absolute -bottom-3 left-1/2 z-0 h-6 w-44 -translate-x-1/2 rounded-full opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 bg-gradient-radial from-white/55 via-white/28 to-transparent blur-xl"
            aria-hidden="true"
          ></span>
        </div>
        <a
          href="#"
          class="inline-flex items-center gap-2 transition border border-gray-300 text-sm font-medium h-10 rounded-full pr-4 pl-4 hover:bg-gray-200 text-text-secondary bg-gray-100"
        >
          App Store
          <Play class="w-4 h-4" />
        </a>
      </div>
    </div>

<div class="lg:mt-0 mt-0 relative">
      <div class="absolute left-40 bottom-30 h-64 w-64 bg-gradient-to-br from-primary/20 to-secondary/20 blur-2xl rounded-full pointer-events-none"></div>

      <div class="relative mx-auto max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] h-[480px] sm:h-[520px] lg:h-[600px] overflow-visible">

        <!-- Left Device: Phone (rotated left) - Smallest -->
        <div class="absolute left-0 sm:left-2 lg:left-4 top-12 sm:top-16 lg:top-20 -rotate-6 z-0">
          <img
            :src="phone"
            alt="Left Phone Screen"
            class="w-36 sm:w-44 lg:w-52 h-64 sm:h-80 lg:h-96 object-cover rounded-[22px] sm:rounded-3xl lg:rounded-[28px]"
          />
        </div>

        <!-- Center Device: Tablet (front, rotated right) - Medium -->
        <div class="absolute lg:translate-x-1/4 lg:right-0 top-8 sm:top-12 lg:top-16 rotate-6 z-20">
          <img
            :src="ipad"
            alt="Center Tablet Screen"
            class="w-48 sm:w-60 lg:w-72 h-64 sm:h-80 lg:h-96 object-cover"
          />
        </div>

        <!-- Right Device: Desktop/Monitor - Largest -->
        <div class="absolute sm:right-2  top-20 sm:top-24 lg:top-28 z-10">
          <img
            :src="screen"
            alt="Right Desktop Monitor"
            class="w-64 sm:w-80 lg:w-[450px] h-48 sm:h-60 lg:h-96 object-cover rounded-[12px] sm:rounded-[16px] lg:rounded-[20px]"
          />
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