<template>
  <footer class="bg-gradient-to-br from-primary via-primary-dark to-secondary text-white mt-auto relative overflow-hidden">
    <!-- Decorative Elements -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
    </div>

    <div class="container mx-auto px-6 py-12 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- Brand Section -->
        <div class="text-center md:text-left">
          <h3 class="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            OMIKO
          </h3>
          <p class="text-lg text-gray-100 mb-6 max-w-md">
            Automatyzujemy i usprawniamy procesy biznesowe, abyś mógł skupić się na rozwijaniu swojej firmy.
          </p>
          <div class="flex items-center gap-3 justify-center md:justify-start">
            <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle2 :size="20" class="text-success" />
              <span class="text-sm font-medium">Dołącz do naszych klientów</span>
            </div>
          </div>
        </div>

        <!-- Contact Section -->
        <div class="space-y-4">
          <h4 class="text-xl font-bold mb-6 text-center md:text-left">Skontaktuj się z nami</h4>
          <div class="space-y-4">
            <a
              href="mailto:kontakt@omiko.pl"
              class="flex items-center gap-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 p-4 rounded-xl group"
            >
              <div class="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg group-hover:scale-110 transition-transform">
                <Mail :size="24" />
              </div>
              <div>
                <p class="text-sm text-gray-300">Email</p>
                <p class="font-semibold">kontakt@omiko.pl</p>
              </div>
            </a>

            <a
              href="tel:+48608746748"
              class="flex items-center gap-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 p-4 rounded-xl group"
            >
              <div class="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg group-hover:scale-110 transition-transform">
                <Phone :size="24" />
              </div>
              <div>
                <p class="text-sm text-gray-300">Telefon</p>
                <p class="font-semibold">+48 608 746 748</p>
              </div>
            </a>

            <a
              href="https://wa.me/+48608746748?text=Cześć! Chciałbym porozmawiać o współpracy."
              target="_blank"
              class="flex items-center gap-4 bg-[#25D366]/20 backdrop-blur-sm hover:bg-[#25D366]/30 transition-all duration-300 p-4 rounded-xl group"
            >
              <div class="flex items-center justify-center w-12 h-12 bg-[#25D366]/30 rounded-lg group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <div>
                <p class="text-sm text-gray-300">WhatsApp</p>
                <p class="font-semibold">+48 608 746 748</p>
              </div>
            </a>

            <!-- <div class="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <div class="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg">
                <MapPin :size="24" />
              </div>
              <div>
                <p class="text-sm text-gray-300">Adres</p>
                <p class="font-semibold">ul. Przykładowa 1, Warszawa</p>
              </div>
            </div> -->
          </div>
        </div>
      </div>

      <!-- Copyright Section -->
      <div class="mt-12 pt-8 border-t border-white/20 text-center">
        <p class="text-gray-200 text-sm">
          &copy; {{ currentYear }} OMIKO. Wszelkie prawa zastrzeżone. Stworzone z ❤️ dla Twojego biznesu.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>
