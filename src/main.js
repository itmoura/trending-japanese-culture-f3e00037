// Componente principal da aplicação
const App = {
  name: 'App',
  template: `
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

          <!-- Feature Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              v-for="feature in features" 
              :key="feature.id"
              @click="activeSection = feature.section"
              class="bg-white rounded-xl shadow-lg p-6 card-hover cursor-pointer"
            >
              <div :class="['w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white mb-4', feature.bgClass]">
                <i :class="feature.icon"></i>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">{{ feature.title }}</h3>
              <p class="text-gray-600 text-sm">{{ feature.description }}</p>
            </div>
          </div>
        </div>

        <!-- Traditions Section -->
        <traditions-section v-if="activeSection === 'traditions'"></traditions-section>
        
        <!-- Dictionary Section -->
        <dictionary-section v-if="activeSection === 'dictionary'"></dictionary-section>
        
        <!-- Quiz Section -->
        <quiz-section v-if="activeSection === 'quiz'"></quiz-section>
        
        <!-- Gallery Section -->
        <gallery-section v-if="activeSection === 'gallery'"></gallery-section>
        
        <!-- Etiquette Section -->
        <etiquette-section v-if="activeSection === 'etiquette'"></etiquette-section>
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
  `,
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
      ],
      features: [
        {
          id: 1,
          title: 'Tradições Milenares',
          description: 'Descubra festivais, cerimônias e costumes que moldaram o Japão',
          icon: 'fas fa-torii-gate',
          bgClass: 'bg-red-500',
          section: 'traditions'
        },
        {
          id: 2,
          title: 'Aprenda Japonês',
          description: 'Palavras essenciais com pronúncia e contexto cultural',
          icon: 'fas fa-language',
          bgClass: 'bg-blue-500',
          section: 'dictionary'
        },
        {
          id: 3,
          title: 'Teste seus Conhecimentos',
          description: 'Quiz interativo sobre cultura, história e tradições',
          icon: 'fas fa-brain',
          bgClass: 'bg-green-500',
          section: 'quiz'
        },
        {
          id: 4,
          title: 'Arte e Arquitetura',
          description: 'Galeria visual da estética japonesa através dos séculos',
          icon: 'fas fa-palette',
          bgClass: 'bg-purple-500',
          section: 'gallery'
        },
        {
          id: 5,
          title: 'Etiqueta Social',
          description: 'Aprenda as regras de comportamento da sociedade japonesa',
          icon: 'fas fa-bow',
          bgClass: 'bg-yellow-500',
          section: 'etiquette'
        },
        {
          id: 6,
          title: 'Experiência Imersiva',
          description: 'Conteúdo interativo com animações e feedback visual',
          icon: 'fas fa-vr-cardboard',
          bgClass: 'bg-indigo-500',
          section: 'home'
        }
      ]
    }
  }
}

// Carregar componentes dinamicamente
async function loadComponents() {
  try {
    // Importar todos os componentes
    const [
      TraditionsSection,
      DictionarySection, 
      QuizSection,
      GallerySection,
      EtiquetteSection
    ] = await Promise.all([
      import('./components/TraditionsSection.js'),
      import('./components/DictionarySection.js'),
      import('./components/QuizSection.js'),
      import('./components/GallerySection.js'),
      import('./components/EtiquetteSection.js')
    ])

    // Registrar componentes
    App.components = {
      'traditions-section': TraditionsSection.default,
      'dictionary-section': DictionarySection.default,
      'quiz-section': QuizSection.default,
      'gallery-section': GallerySection.default,
      'etiquette-section': EtiquetteSection.default
    }

    // Criar e montar aplicação
    const { createApp } = Vue
    createApp(App).mount('#app')

  } catch (error) {
    console.error('Erro ao carregar componentes:', error)
    
    // Fallback: criar app sem componentes externos
    const { createApp } = Vue
    createApp(App).mount('#app')
  }
}

// Inicializar aplicação
loadComponents()
