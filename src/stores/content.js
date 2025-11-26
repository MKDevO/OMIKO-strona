import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useContentStore = defineStore('content', () => {
  const services = ref([
    {
      id: 1,
      title: 'Konsulting biznesowy',
      description: 'Profesjonalne doradztwo w zakresie rozwoju Twojej firmy.',
      icon: 'briefcase'
    },
    {
      id: 2,
      title: 'Analiza rynku',
      description: 'Szczegółowa analiza rynku i konkurencji.',
      icon: 'chart'
    },
    {
      id: 3,
      title: 'Optymalizacja procesów',
      description: 'Usprawnienie procesów biznesowych w Twojej organizacji.',
      icon: 'cog'
    },
    {
      id: 4,
      title: 'Szkolenia',
      description: 'Profesjonalne szkolenia dla Twojego zespołu.',
      icon: 'education'
    }
  ])

  const companyInfo = ref({
    name: 'OMIKO',
    tagline: 'Profesjonalne rozwiązania dla Twojego biznesu',
    description: 'OMIKO to firma świadcząca kompleksowe usługi doradcze dla przedsiębiorstw. Naszym celem jest wspieranie rozwoju firm poprzez dostarczanie innowacyjnych rozwiązań.',
    email: 'kontakt@omiko.pl',
    phone: '+48 123 456 789',
    address: 'ul. Przykładowa 1, 00-001 Warszawa'
  })

  const teamMembers = ref([
    {
      id: 1,
      name: 'Jan Kowalski',
      position: 'CEO & Founder',
      bio: 'Ekspert w dziedzinie zarządzania z 15-letnim doświadczeniem.'
    },
    {
      id: 2,
      name: 'Anna Nowak',
      position: 'Head of Consulting',
      bio: 'Specjalistka w zakresie konsultingu biznesowego.'
    },
    {
      id: 3,
      name: 'Piotr Wiśniewski',
      position: 'Lead Analyst',
      bio: 'Analityk rynkowy z pasją do danych.'
    }
  ])

  return {
    services,
    companyInfo,
    teamMembers
  }
})
