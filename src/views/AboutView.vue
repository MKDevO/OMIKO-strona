<template>
  <MainLayout>
    <div class="bg-primary text-white py-16">
      <div class="container mx-auto px-6">
        <h1 class="text-4xl md:text-5xl font-bold text-center">
          O nas
        </h1>
      </div>
    </div>

    <div class="container mx-auto px-6 py-16">
      <div class="max-w-4xl mx-auto">
        <Card variant="elevated" class="mb-12">
          <h2 class="text-3xl font-bold text-primary mb-6">
            {{ companyInfo.name }}
          </h2>
          <p class="text-text-secondary text-lg leading-relaxed mb-6">
            {{ companyInfo.description }}
          </p>
          <p class="text-text-secondary text-lg leading-relaxed">
            Nasz zespół składa się z doświadczonych profesjonalistów, którzy pasjonują się tym, co robią.
            Stawiamy na indywidualne podejście do każdego klienta i dostarczamy rozwiązania
            najwyższej jakości.
          </p>
        </Card>

        <div class="mb-12">
          <h2 class="text-3xl font-bold text-text-primary mb-8 text-center">
            Nasz zespół
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              v-for="member in teamMembers"
              :key="member.id"
              variant="elevated"
              hoverable
            >
              <div class="text-center">
                <div class="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span class="text-3xl font-bold text-primary">
                    {{ member.name.split(' ').map(n => n[0]).join('') }}
                  </span>
                </div>
                <h3 class="text-xl font-semibold text-text-primary mb-2">
                  {{ member.name }}
                </h3>
                <p class="text-primary font-medium mb-3">
                  {{ member.position }}
                </p>
                <p class="text-text-secondary text-sm">
                  {{ member.bio }}
                </p>
              </div>
            </Card>
          </div>
        </div>

        <div class="bg-surface rounded-lg p-8">
          <h2 class="text-2xl font-bold text-text-primary mb-6 text-center">
            Nasze wartości
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="text-center">
              <div class="text-4xl mb-3">🎯</div>
              <h3 class="font-semibold text-text-primary mb-2">Profesjonalizm</h3>
              <p class="text-text-secondary text-sm">
                Najwyższa jakość we wszystkim, co robimy
              </p>
            </div>
            <div class="text-center">
              <div class="text-4xl mb-3">🤝</div>
              <h3 class="font-semibold text-text-primary mb-2">Partnerstwo</h3>
              <p class="text-text-secondary text-sm">
                Budujemy długoterminowe relacje z klientami
              </p>
            </div>
            <div class="text-center">
              <div class="text-4xl mb-3">💡</div>
              <h3 class="font-semibold text-text-primary mb-2">Innowacyjność</h3>
              <p class="text-text-secondary text-sm">
                Szukamy nowoczesnych rozwiązań
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useContentStore } from '@/stores/content'
import MainLayout from '@/components/layout/MainLayout.vue'
import Card from '@/components/ui/Card.vue'

const contentStore = useContentStore()
const { companyInfo, teamMembers } = storeToRefs(contentStore)
</script>
