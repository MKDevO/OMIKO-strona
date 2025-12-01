<template>
  <MainLayout>
    <!-- Hero Section -->
    <div class="bg-primary text-white py-16">
      <div class="container mx-auto px-6">
        <h1 class="text-4xl md:text-5xl font-bold text-center">
          Oferta
        </h1>
        <p class="text-xl text-center mt-4 text-gray-100">
          Kompleksowe rozwiązania dla Twojego biznesu
        </p>
      </div>
    </div>

    <!-- Services Sections -->
    <div class="container mx-auto px-6 py-16">
      <!-- Service 1: Strony Internetowe -->
      <section id="websites" class="mb-24 scroll-mt-24">
        <div class="max-w-5xl mx-auto">
          <div class="flex items-center gap-4 mb-6">
            <div class="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <Globe :size="32" />
            </div>
            <h2 class="text-3xl md:text-4xl font-bold text-text-primary">Strony Internetowe</h2>
          </div>
          <p class="text-lg text-text-secondary mb-8">
            Profesjonalne strony www, które skutecznie reprezentują Twoją firmę w internecie. Nasze rozwiązania są nowoczesne, responsywne i zoptymalizowane pod kątem SEO.
          </p>
          <div class="grid md:grid-cols-2 gap-6 mb-8">
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Szczegółowo</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Strony wizytówkowe dla małych firm
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Landing pages dla kampanii marketingowych
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Strony korporacyjne dla dużych organizacji
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Pełna responsywność na wszystkich urządzeniach
                </li>
              </ul>
            </Card>
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Technologie</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Vue.js, React, Next.js
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Tailwind CSS dla nowoczesnego designu
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Optymalizacja wydajności i SEO
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Personalizowany CMS do zarządzania treścią
                </li>
              </ul>
            </Card>
          </div>
          <Button variant="primary" size="lg" @click="$router.push('/contact')">
            Dowiedz się więcej
          </Button>
        </div>
      </section>

      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-24"></div>

      <!-- Service 2: E-Commerce -->
      <section id="ecommerce" class="mb-24 scroll-mt-24">
        <div class="max-w-5xl mx-auto">
          <div class="flex items-center gap-4 mb-6">
            <div class="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <ShoppingCart :size="32" />
            </div>
            <h2 class="text-3xl md:text-4xl font-bold text-text-primary">E-Commerce</h2>
          </div>
          <p class="text-lg text-text-secondary mb-8">
            Budujemy sklepy online gotowe na sprzedaż. Oferujemy pełne rozwiązania e-commerce z integracjami płatności, zarządzaniem magazynem i systemami CRM.
          </p>
          <div class="grid md:grid-cols-2 gap-6 mb-8">
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Funkcjonalności</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Zaawansowany system produktów i kategorii
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Integracja z bramkami płatności
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Panel administracyjny do zarządzania
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  System rabatów i kuponów
                </li>
              </ul>
            </Card>
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Integracje</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Przelewy24, PayU, Stripe
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  InPost, DPD, Poczta Polska
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Systemy magazynowe (WMS)
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Google Analytics, Facebook Pixel
                </li>
              </ul>
            </Card>
          </div>
          <Button variant="primary" size="lg" @click="$router.push('/contact')">
            Zapytaj o ofertę
          </Button>
        </div>
      </section>

      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-24"></div>

      <!-- Service 3: Automatyzacja Procesów -->
      <section id="automation" class="mb-24 scroll-mt-24">
        <div class="max-w-5xl mx-auto">
          <div class="flex items-center gap-4 mb-6">
            <div class="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <Zap :size="32" />
            </div>
            <h2 class="text-3xl md:text-4xl font-bold text-text-primary">Automatyzacja Procesów</h2>
          </div>
          <p class="text-lg text-text-secondary mb-8">
            Usprawniamy Twoje procesy biznesowe poprzez inteligentną automatyzację. Oszczędzamy Twój czas i redukujemy koszty operacyjne.
          </p>
          <div class="grid md:grid-cols-2 gap-6 mb-8">
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Obszary automatyzacji</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Automatyzacja procesów sprzedażowych
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Integracja systemów i aplikacji
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Automatyczne raporty i powiadomienia
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Workflow i zarządzanie zadaniami
                </li>
              </ul>
            </Card>
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Korzyści</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <TrendingUp class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Oszczędność czasu do 70%
                </li>
                <li class="flex items-start text-text-secondary">
                  <TrendingUp class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Redukcja błędów ludzkich
                </li>
                <li class="flex items-start text-text-secondary">
                  <TrendingUp class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Lepsze wykorzystanie zasobów
                </li>
                <li class="flex items-start text-text-secondary">
                  <TrendingUp class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Skalowalność procesów
                </li>
              </ul>
            </Card>
          </div>
          <Button variant="primary" size="lg" @click="$router.push('/contact')">
            Zapytaj o ofertę
          </Button>
        </div>
      </section>

      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-24"></div>

      <!-- Service 4: Systemy Customowe -->
      <section id="custom-systems" class="mb-24 scroll-mt-24">
        <div class="max-w-5xl mx-auto">
          <div class="flex items-center gap-4 mb-6">
            <div class="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <Box :size="32" />
            </div>
            <h2 class="text-3xl md:text-4xl font-bold text-text-primary">Systemy Customowe</h2>
          </div>
          <p class="text-lg text-text-secondary mb-8">
            Tworzymy dedykowane rozwiązania IT dopasowane do unikalnych potrzeb Twojej organizacji. Od koncepcji po wdrożenie i wsparcie.
          </p>
          <div class="grid md:grid-cols-2 gap-6 mb-8">
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Rodzaje systemów</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Systemy ERP i CRM
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Aplikacje webowe i mobilne
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Platformy B2B i portale
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Systemy raportowania i BI
                </li>
              </ul>
            </Card>
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Proces realizacji</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Analiza potrzeb i konsultacje
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Projektowanie architektury
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Rozwój iteracyjny (Agile)
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Wdrożenie i szkolenia
                </li>
              </ul>
            </Card>
          </div>
          <Button variant="primary" size="lg" @click="$router.push('/contact')">
            Co możemy dla Ciebie zrobić?
          </Button>
        </div>
      </section>

      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-24"></div>

      <!-- Service 5: Wsparcie SaaS - HIGHLIGHTED -->
      <section id="saas-support" class="mb-24 scroll-mt-24">
        <div class="max-w-5xl mx-auto">
          <div class="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 ring-2 ring-orange-500 relative">
            <div class="absolute -top-4 -right-4 flex h-12 w-12">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-12 w-12 bg-orange-500 items-center justify-center text-white text-2xl">⭐</span>
            </div>

            <div class="flex items-center gap-4 mb-4">
              <div class="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <Headphones :size="32" />
              </div>
              <div>
                <h2 class="text-3xl md:text-4xl font-bold text-text-primary">Wsparcie SaaS</h2>
                <span class="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full mt-2">
                  Nasza przewaga konkurencyjna!
                </span>
              </div>
            </div>
            <p class="text-lg text-text-secondary mb-8">
              To wyróżnia OMIKO! Oferujemy kompleksowe wsparcie dla aplikacji SaaS - od rozwoju produktu, przez infrastrukturę, po obsługę klienta.
            </p>
            <div class="grid md:grid-cols-2 gap-6 mb-8">
              <Card variant="elevated" class="bg-white">
                <h3 class="text-xl font-semibold text-text-primary mb-3">Zakres wsparcia</h3>
                <ul class="space-y-2">
                  <li class="flex items-start text-text-secondary">
                    <Check class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Rozwój i utrzymanie produktu SaaS
                  </li>
                  <li class="flex items-start text-text-secondary">
                    <Check class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Zarządzanie infrastrukturą chmurową
                  </li>
                  <li class="flex items-start text-text-secondary">
                    <Check class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Monitoring i optymalizacja wydajności
                  </li>
                  <li class="flex items-start text-text-secondary">
                    <Check class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Wsparcie techniczne dla użytkowników
                  </li>
                </ul>
              </Card>
              <Card variant="elevated" class="bg-white">
                <h3 class="text-xl font-semibold text-text-primary mb-3">Dlaczego my?</h3>
                <ul class="space-y-2">
                  <li class="flex items-start text-text-secondary">
                    <TrendingUp class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Doświadczenie w skalowaniu SaaS
                  </li>
                  <li class="flex items-start text-text-secondary">
                    <TrendingUp class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Wsparcie 24/7 dla krytycznych systemów
                  </li>
                  <li class="flex items-start text-text-secondary">
                    <TrendingUp class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    Proaktywne monitorowanie i alerty
                  </li>
                  <li class="flex items-start text-text-secondary">
                    <TrendingUp class="w-5 h-5 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                    SLA gwarantujące dostępność
                  </li>
                </ul>
              </Card>
            </div>
            <Button variant="primary" size="lg" class="bg-orange-500 hover:bg-orange-600" @click="$router.push('/contact')">
              Dowiedz się więcej
            </Button>
          </div>
        </div>
      </section>

      <div class="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-24"></div>

      <!-- Service 6: Konsulting & SEO -->
      <section id="consulting-seo" class="mb-24 scroll-mt-24">
        <div class="max-w-5xl mx-auto">
          <div class="flex items-center gap-4 mb-6">
            <div class="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <TrendingUp :size="32" />
            </div>
            <h2 class="text-3xl md:text-4xl font-bold text-text-primary">Konsulting & SEO</h2>
          </div>
          <p class="text-lg text-text-secondary mb-8">
            Pomagamy rozwijać Twój biznes online poprzez strategiczne doradztwo i profesjonalne pozycjonowanie w wyszukiwarkach.
          </p>
          <div class="grid md:grid-cols-2 gap-6 mb-8">
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">Konsulting</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Audyt obecności online
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Strategia rozwoju cyfrowego
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Analiza konkurencji
                </li>
                <li class="flex items-start text-text-secondary">
                  <Check class="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  Doradztwo technologiczne
                </li>
              </ul>
            </Card>
            <Card variant="elevated">
              <h3 class="text-xl font-semibold text-text-primary mb-3">SEO</h3>
              <ul class="space-y-2">
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Audyt SEO i analiza słów kluczowych
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Optymalizacja on-page i techniczna
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Link building i content marketing
                </li>
                <li class="flex items-start text-text-secondary">
                  <Code class="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Monitorowanie pozycji i raportowanie
                </li>
              </ul>
            </Card>
          </div>
          <Button variant="primary" size="lg" @click="$router.push('/contact')">
            Zapytaj o ofertę
          </Button>
        </div>
      </section>

      <!-- CTA Section -->
      <div class="mt-16 bg-surface rounded-lg p-8 max-w-3xl mx-auto text-center">
        <h2 class="text-2xl font-bold text-text-primary mb-4">
          Nie znalazłeś tego, czego szukasz?
        </h2>
        <p class="text-text-secondary mb-6">
          Skontaktuj się z nami, a wspólnie znajdziemy najlepsze rozwiązanie dla Twojej firmy.
        </p>
        <Button
          variant="primary"
          size="lg"
          @click="$router.push('/contact')"
        >
          Skontaktuj się z nami
        </Button>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import {
  Globe,
  ShoppingCart,
  Zap,
  Box,
  Headphones,
  TrendingUp,
  Check,
  Code
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()

// Scroll to section if hash is present
onMounted(() => {
  if (route.hash) {
    setTimeout(() => {
      const element = document.querySelector(route.hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }
})
</script>
