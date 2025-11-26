# OMIKO - Strona Firmowa

Profesjonalna strona internetowa dla firmy OMIKO, zbudowana w oparciu o nowoczesne technologie webowe.

## Technologie

Projekt został zbudowany zgodnie z oficjalnym blueprintem technologicznym:

### Core Stack
- **Framework**: Vue 3 (Composition API)
- **State Management**: Pinia
- **Styling**: Tailwind CSS (Utility-First)
- **Routing**: Vue Router
- **Build Tool**: Vite

### Architektura
- **Component-Based Architecture (CBA)** - Komponenty wielokrotnego użytku z pojedynczą odpowiedzialnością
- **Modular Pinia Stores** - Oddzielne store'y według funkcjonalności domenowej
- **Naming Conventions**: PascalCase dla komponentów, camelCase dla plików JavaScript

### Custom Color Palette
```js
colors: {
  primary: '#1E40AF',        // Główny kolor akcentu
  'primary-dark': '#1E3A8A', // Wariant primary dla hover/active
  secondary: '#6366F1',       // Drugorzędny kolor
  success: '#10B981',         // Kolor sukcesu
  error: '#EF4444',           // Kolor błędu
  surface: '#F9FAFB',         // Tło dla kart/paneli
  background: '#FFFFFF',      // Główne tło aplikacji
  'text-primary': '#111827',  // Główny kolor tekstu
  'text-secondary': '#6B7280' // Drugorzędny kolor tekstu
}
```

## Struktura Projektu

```
src/
├── assets/          # Zasoby statyczne i style
├── components/
│   ├── layout/      # Komponenty layoutu (Header, Footer, MainLayout)
│   └── ui/          # Komponenty UI (Button, Card, Input)
├── router/          # Konfiguracja Vue Router
├── stores/          # Pinia stores
│   ├── ui.js        # Store dla UI/Global state
│   └── content.js   # Store dla danych domenowych
└── views/           # Komponenty widoków (strony)
```

## Instalacja

```bash
# Instalacja zależności
npm install

# Uruchomienie serwera deweloperskiego
npm run dev

# Budowanie do produkcji
npm run build

# Podgląd buildu produkcyjnego
npm run preview
```

## Funkcjonalności

### Landing Page
- Hero section z animacjami scroll
- Sekcja klientów z animowanym ticker
- Showcase funkcji z 6 kafelkami
- Sekcja opinii klientów
- Pricing z przełącznikiem miesięczny/roczny
- Call-to-action z gradientowym tłem
- Animacje on-scroll dla wszystkich sekcji

### Ogólne
- Responsywny design (mobile-first)
- Nawigacja z obsługą mobilną
- Strona O nas z informacjami o firmie i zespole
- Prezentacja usług
- Formularz kontaktowy z walidacją
- Komponenty UI wielokrotnego użytku
- Zarządzanie stanem przez Pinia
- Płynne animacje przewijania
- Niestandardowy scrollbar

## Development Guidelines

1. Wszystkie style wyłącznie przez klasy Tailwind CSS w template
2. Unikanie pisania surowego CSS (z wyjątkiem importów i resetów)
3. Komponenty oparte na Composition API
4. Wykorzystanie custom color palette z tailwind.config.js
5. Atomic UI components dla spójności

## Licencja

© 2025 OMIKO. Wszelkie prawa zastrzeżone.
