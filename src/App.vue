<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Header Navigation -->
    <header class="bg-white shadow-lg sticky top-0 z-50">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <!-- Logo -->
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
              <i class="fas fa-torii-gate text-white text-lg"></i>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-800">🎌 Nihon Explorer</h1>
              <p class="text-xs text-gray-500">Portal da Cultura Japonesa</p>
            </div>
          </div>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:flex space-x-6">
            <button 
              v-for="section in sections" 
              :key="section.id"
              @click="activeSection = section.id"
              :class="[
                'px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2',
                activeSection === section.id 
                  ? 'bg-red-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:bg-gray-100'
              ]"
            >
              <i :class="section.icon"></i>
              <span>{{ section.name }}</span>
            </button>
          </div>
          
          <!-- Mobile Menu Button -->
          <button 
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <i class="fas fa-bars text-gray-600"></i>
          </button>
        </div>
        
        <!-- Mobile Navigation -->
        <div v-if="mobileMenuOpen" class="md:hidden mt-4 pb-4 border-t pt-4">
          <div class="grid grid-cols-2 gap-2">
            <button 
              v-for="section in sections" 
              :key="section.id"
              @click="activeSection = section.id; mobileMenuOpen = false"
              :class="[
                'p-3 rounded-lg transition-all duration-300 flex flex-col items-center space-y-1',
                activeSection === section.id 
                  ? 'bg-red-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              ]"
            >
              <i :class="section.icon"></i>
              <span class="text-xs">{{ section.name }}</span>
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <!-- Hero Section -->
      <div v-if="activeSection === 'home'" class="animate-fade-in-up">
        <div class="bg-sakura-gradient rounded-2xl p-8 mb-8 text-center">
          <div class="max-w-3xl mx-auto">
            <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              日本文化へようこそ
            </h2>
            <p class="text-xl text-gray-700 mb-2 japanese-text">
              Nihon Bunka e Yōkoso
            </p>
            <p class="text-lg text-gray-600 mb-6">
              Bem-vindo à Cultura Japonesa
            </p>
            <p class="text-gray-600 leading-relaxed">
              Explore a rica tradição, arte, filosofia e estilo de vida do Japão através de uma experiência interativa e educativa.
            </p>
          </div>
        </div>
        
        <!-- Quick Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-white rounded-xl p-6 text-center shadow-lg card-hover">
            <div class="text-3xl mb-2">🏯</div>
            <div class="text-2xl font-bold text-gray-800">47</div>
            <div class="text-sm text-gray-600">Prefeituras</div>
          </div>
          <div class="bg-white rounded-xl p-6 text-center shadow-lg card-hover">
            <div class="text-3xl mb-2">🎌</div>
            <div class="text-2xl font-bold text-gray-800">1000+</div>
            <div class="text-sm text-gray-600">Tradições</div>
          </div>
          <div class="bg-white rounded-xl p-6 text-center shadow-lg card-hover">
            <div class="text-3xl mb-2">🌸</div>
            <div class="text-2xl font-bold text-gray-800">365</div>
            <div class="text-sm text-gray-600">Festivais/Ano</div>
          </div>
          <div class="bg-white rounded-xl p-6 text-center shadow-lg card-hover">
            <div class="text-3xl mb-2">🥢</div>
            <div class="text-2xl font-bold text-gray-800">2000+</div>
            <div class="text-sm text-gray-600">Anos de História</div>
          </div>
        </div>
      </div>

      <!-- Traditions Section -->
      <TraditionsSection v-if="activeSection === 'traditions'" />
      
      <!-- Dictionary Section -->
      <DictionarySection v-if="activeSection === 'dictionary'" />
      
      <!-- Quiz Section -->
      <QuizSection v-if="activeSection === 'quiz'" />
      
      <!-- Gallery Section -->
      <GallerySection v-if="activeSection === 'gallery'" />
      
      <!-- Etiquette Section -->
      <EtiquetteSection v-if="activeSection === 'etiquette'" />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-8 mt-16">
      <div class="container mx-auto px-4 text-center">
        <div class="flex items-center justify-center space-x-3 mb-4">
          <div class="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <i class="fas fa-torii-gate text-white"></i>
          </div>
          <span class="text-xl font-bold">Nihon Explorer</span>
        </div>
        <p class="text-gray-400 mb-4">
          Desenvolvido com ❤️ pela AWS Amazon Q CLI
        </p>
        <p class="text-sm text-gray-500">
          © 2025 - Explorando a beleza da cultura japonesa
        </p>
      </div>
    </footer>
  </div>
</template>

<script>
import TraditionsSection from './components/TraditionsSection.js'
import DictionarySection from './components/DictionarySection.js'
import QuizSection from './components/QuizSection.js'
import GallerySection from './components/GallerySection.js'
import EtiquetteSection from './components/EtiquetteSection.js'

export default {
  name: 'App',
  components: {
    TraditionsSection,
    DictionarySection,
    QuizSection,
    GallerySection,
    EtiquetteSection
  },
  data() {
    return {
      activeSection: 'home',
      mobileMenuOpen: false,
      sections: [
        { id: 'home', name: 'Início', icon: 'fas fa-home' },
        { id: 'traditions', name: 'Tradições', icon: 'fas fa-torii-gate' },
        { id: 'dictionary', name: 'Dicionário', icon: 'fas fa-language' },
        { id: 'quiz', name: 'Quiz', icon: 'fas fa-question-circle' },
        { id: 'gallery', name: 'Galeria', icon: 'fas fa-images' },
        { id: 'etiquette', name: 'Etiqueta', icon: 'fas fa-bow' }
      ]
    }
  },
  mounted() {
    // Adicionar classe de animação aos elementos quando carregam
    this.$nextTick(() => {
      const elements = document.querySelectorAll('.animate-fade-in-up')
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.style.opacity = '1'
        }, index * 100)
      })
    })
  }
}
</script>
