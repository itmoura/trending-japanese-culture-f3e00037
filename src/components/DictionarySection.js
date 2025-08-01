export default {
  name: 'DictionarySection',
  template: `
    <div class="animate-fade-in-up">
      <!-- Header -->
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          📚 Dicionário Japonês
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Aprenda palavras e expressões essenciais da língua japonesa com pronúncia e contexto cultural.
        </p>
      </div>

      <!-- Search and Filters -->
      <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div class="flex flex-col md:flex-row gap-4">
          <!-- Search Input -->
          <div class="flex-1 relative">
            <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            <input 
              v-model="searchTerm"
              type="text" 
              placeholder="Buscar palavras em português, japonês ou romaji..."
              class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
          </div>
          
          <!-- Category Filter -->
          <select 
            v-model="selectedCategory"
            class="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="all">Todas as categorias</option>
            <option v-for="category in categories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </div>
        
        <!-- Quick Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div class="text-center">
            <div class="text-2xl font-bold text-red-500">{{ filteredWords.length }}</div>
            <div class="text-sm text-gray-600">Palavras</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-blue-500">{{ categories.length }}</div>
            <div class="text-sm text-gray-600">Categorias</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-green-500">{{ studiedWords.length }}</div>
            <div class="text-sm text-gray-600">Estudadas</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-purple-500">{{ favoriteWords.length }}</div>
            <div class="text-sm text-gray-600">Favoritas</div>
          </div>
        </div>
      </div>

      <!-- Words Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="word in paginatedWords" 
          :key="word.id"
          class="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
        >
          <!-- Header -->
          <div class="bg-gradient-to-r from-red-500 to-pink-500 p-4 text-white">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-2xl font-bold japanese-text">{{ word.japanese }}</h3>
                <p class="text-red-100 text-sm">{{ word.romaji }}</p>
              </div>
              <div class="flex space-x-2">
                <button 
                  @click="toggleFavorite(word.id)"
                  :class="[
                    'p-2 rounded-full transition-all',
                    favoriteWords.includes(word.id) 
                      ? 'bg-yellow-400 text-yellow-800' 
                      : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
                  ]"
                >
                  <i class="fas fa-star"></i>
                </button>
                <button 
                  @click="playPronunciation(word.romaji)"
                  class="p-2 rounded-full bg-white bg-opacity-20 text-white hover:bg-opacity-30 transition-all"
                >
                  <i class="fas fa-volume-up"></i>
                </button>
              </div>
            </div>
          </div>
          
          <!-- Content -->
          <div class="p-4">
            <div class="mb-3">
              <h4 class="text-lg font-semibold text-gray-800">{{ word.portuguese }}</h4>
              <span class="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full mt-1">
                {{ word.category }}
              </span>
            </div>
            
            <p class="text-gray-600 text-sm mb-4 leading-relaxed">{{ word.meaning }}</p>
            
            <!-- Example -->
            <div class="bg-gray-50 rounded-lg p-3 mb-4">
              <p class="text-sm font-medium text-gray-700 mb-1">Exemplo:</p>
              <p class="text-sm japanese-text text-gray-800">{{ word.example.japanese }}</p>
              <p class="text-sm text-gray-600">{{ word.example.portuguese }}</p>
            </div>
            
            <!-- Cultural Note -->
            <div v-if="word.culturalNote" class="border-l-4 border-red-500 pl-3 mb-4">
              <p class="text-xs text-gray-600">
                <i class="fas fa-info-circle text-red-500 mr-1"></i>
                {{ word.culturalNote }}
              </p>
            </div>
            
            <!-- Actions -->
            <div class="flex justify-between items-center">
              <button 
                @click="markAsStudied(word.id)"
                :class="[
                  'px-3 py-1 rounded-full text-xs transition-all',
                  studiedWords.includes(word.id)
                    ? 'bg-green-100 text-green-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600'
                ]"
              >
                <i class="fas fa-check mr-1"></i>
                {{ studiedWords.includes(word.id) ? 'Estudada' : 'Marcar como estudada' }}
              </button>
              
              <div class="flex items-center space-x-1 text-xs text-gray-500">
                <i class="fas fa-signal"></i>
                <span>{{ word.difficulty }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center mt-8">
        <div class="flex space-x-2">
          <button 
            @click="currentPage = Math.max(1, currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-4 py-2 rounded-lg bg-white shadow border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          
          <span class="px-4 py-2 bg-red-500 text-white rounded-lg">
            {{ currentPage }} de {{ totalPages }}
          </span>
          
          <button 
            @click="currentPage = Math.min(totalPages, currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-4 py-2 rounded-lg bg-white shadow border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <!-- Study Progress -->
      <div class="bg-white rounded-xl shadow-lg p-6 mt-8">
        <h3 class="text-xl font-bold text-gray-800 mb-4">Seu Progresso</h3>
        <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            class="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
            :style="{ width: studyProgress + '%' }"
          ></div>
        </div>
        <div class="flex justify-between text-sm text-gray-600">
          <span>{{ studiedWords.length }} palavras estudadas</span>
          <span>{{ studyProgress.toFixed(1) }}% completo</span>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      searchTerm: '',
      selectedCategory: 'all',
      currentPage: 1,
      wordsPerPage: 9,
      studiedWords: JSON.parse(localStorage.getItem('studiedWords') || '[]'),
      favoriteWords: JSON.parse(localStorage.getItem('favoriteWords') || '[]'),
      words: [
        {
          id: 1,
          japanese: 'こんにちは',
          romaji: 'konnichiwa',
          portuguese: 'Olá',
          category: 'Cumprimentos',
          meaning: 'Cumprimento usado durante o dia, aproximadamente das 10h às 18h.',
          example: {
            japanese: 'こんにちは、元気ですか？',
            portuguese: 'Olá, como você está?'
          },
          culturalNote: 'É o cumprimento mais comum e seguro de usar em qualquer situação formal ou informal.',
          difficulty: 'Básico'
        },
        {
          id: 2,
          japanese: 'ありがとう',
          romaji: 'arigatou',
          portuguese: 'Obrigado',
          category: 'Cumprimentos',
          meaning: 'Expressão de gratidão informal, usada entre amigos e familiares.',
          example: {
            japanese: 'ありがとう、とても助かりました。',
            portuguese: 'Obrigado, você me ajudou muito.'
          },
          culturalNote: 'Para situações formais, use "arigatou gozaimasu".',
          difficulty: 'Básico'
        },
        {
          id: 3,
          japanese: 'さくら',
          romaji: 'sakura',
          portuguese: 'Cerejeira',
          category: 'Natureza',
          meaning: 'Árvore de cerejeira, símbolo da primavera e da beleza efêmera no Japão.',
          example: {
            japanese: 'さくらがとても美しいです。',
            portuguese: 'As cerejeiras estão muito bonitas.'
          },
          culturalNote: 'As sakura representam a filosofia japonesa sobre a impermanência da vida.',
          difficulty: 'Básico'
        },
        {
          id: 4,
          japanese: 'おいしい',
          romaji: 'oishii',
          portuguese: 'Delicioso',
          category: 'Comida',
          meaning: 'Adjetivo usado para descrever algo saboroso ou delicioso.',
          example: {
            japanese: 'このラーメンはとてもおいしいです。',
            portuguese: 'Este ramen está muito delicioso.'
          },
          culturalNote: 'É educado elogiar a comida no Japão, mostrando apreço pelo chef.',
          difficulty: 'Básico'
        },
        {
          id: 5,
          japanese: 'がんばって',
          romaji: 'ganbatte',
          portuguese: 'Boa sorte / Faça o seu melhor',
          category: 'Encorajamento',
          meaning: 'Expressão de encorajamento, desejando que alguém se esforce ao máximo.',
          example: {
            japanese: 'テストがんばって！',
            portuguese: 'Boa sorte na prova!'
          },
          culturalNote: 'Reflete o valor japonês do esforço e perseverança (ganbari).',
          difficulty: 'Intermediário'
        },
        {
          id: 6,
          japanese: 'もったいない',
          romaji: 'mottainai',
          portuguese: 'Que desperdício',
          category: 'Filosofia',
          meaning: 'Expressa pesar pelo desperdício de algo valioso ou útil.',
          example: {
            japanese: 'まだ食べられるのに、もったいない。',
            portuguese: 'Ainda dá para comer, que desperdício.'
          },
          culturalNote: 'Conceito budista que valoriza o uso consciente dos recursos.',
          difficulty: 'Avançado'
        },
        {
          id: 7,
          japanese: 'いただきます',
          romaji: 'itadakimasu',
          portuguese: 'Bom apetite',
          category: 'Comida',
          meaning: 'Expressão de gratidão dita antes de comer, agradecendo pela comida.',
          example: {
            japanese: 'みんなでいただきます！',
            portuguese: 'Vamos todos comer!'
          },
          culturalNote: 'Mostra respeito pelos ingredientes, cozinheiro e natureza.',
          difficulty: 'Básico'
        },
        {
          id: 8,
          japanese: 'おつかれさま',
          romaji: 'otsukaresama',
          portuguese: 'Obrigado pelo trabalho duro',
          category: 'Trabalho',
          meaning: 'Expressão de reconhecimento pelo esforço de alguém.',
          example: {
            japanese: '今日もおつかれさまでした。',
            portuguese: 'Obrigado pelo trabalho duro hoje também.'
          },
          culturalNote: 'Usada constantemente no ambiente de trabalho japonês.',
          difficulty: 'Intermediário'
        },
        {
          id: 9,
          japanese: 'わび・さび',
          romaji: 'wabi-sabi',
          portuguese: 'Beleza na imperfeição',
          category: 'Filosofia',
          meaning: 'Conceito estético que encontra beleza na imperfeição e impermanência.',
          example: {
            japanese: 'この古い茶碗にはわび・さびがある。',
            portuguese: 'Esta tigela antiga tem wabi-sabi.'
          },
          culturalNote: 'Filosofia central na arte, arquitetura e design japonês.',
          difficulty: 'Avançado'
        },
        {
          id: 10,
          japanese: 'おもてなし',
          romaji: 'omotenashi',
          portuguese: 'Hospitalidade',
          category: 'Cultura',
          meaning: 'Hospitalidade japonesa caracterizada pelo cuidado sincero com os outros.',
          example: {
            japanese: 'このホテルのおもてなしは素晴らしい。',
            portuguese: 'A hospitalidade deste hotel é maravilhosa.'
          },
          culturalNote: 'Vai além do serviço, é uma filosofia de cuidado genuíno.',
          difficulty: 'Avançado'
        },
        {
          id: 11,
          japanese: 'すみません',
          romaji: 'sumimasen',
          portuguese: 'Desculpe / Com licença',
          category: 'Cumprimentos',
          meaning: 'Expressão versátil usada para pedir desculpas ou chamar atenção.',
          example: {
            japanese: 'すみません、駅はどこですか？',
            portuguese: 'Com licença, onde fica a estação?'
          },
          culturalNote: 'Uma das palavras mais úteis e frequentemente usadas no japonês.',
          difficulty: 'Básico'
        },
        {
          id: 12,
          japanese: 'かわいい',
          romaji: 'kawaii',
          portuguese: 'Fofo / Bonito',
          category: 'Descrição',
          meaning: 'Adjetivo para descrever algo fofo, bonito ou adorável.',
          example: {
            japanese: 'この猫はとてもかわいいです。',
            portuguese: 'Este gato é muito fofo.'
          },
          culturalNote: 'Parte importante da cultura pop japonesa e estética kawaii.',
          difficulty: 'Básico'
        }
      ]
    }
  },
  computed: {
    categories() {
      return [...new Set(this.words.map(word => word.category))]
    },
    filteredWords() {
      let filtered = this.words
      
      if (this.selectedCategory !== 'all') {
        filtered = filtered.filter(word => word.category === this.selectedCategory)
      }
      
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase()
        filtered = filtered.filter(word => 
          word.portuguese.toLowerCase().includes(term) ||
          word.japanese.includes(term) ||
          word.romaji.toLowerCase().includes(term) ||
          word.meaning.toLowerCase().includes(term)
        )
      }
      
      return filtered
    },
    paginatedWords() {
      const start = (this.currentPage - 1) * this.wordsPerPage
      const end = start + this.wordsPerPage
      return this.filteredWords.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredWords.length / this.wordsPerPage)
    },
    studyProgress() {
      return (this.studiedWords.length / this.words.length) * 100
    }
  },
  methods: {
    toggleFavorite(wordId) {
      const index = this.favoriteWords.indexOf(wordId)
      if (index > -1) {
        this.favoriteWords.splice(index, 1)
      } else {
        this.favoriteWords.push(wordId)
      }
      localStorage.setItem('favoriteWords', JSON.stringify(this.favoriteWords))
    },
    markAsStudied(wordId) {
      if (!this.studiedWords.includes(wordId)) {
        this.studiedWords.push(wordId)
        localStorage.setItem('studiedWords', JSON.stringify(this.studiedWords))
      }
    },
    playPronunciation(romaji) {
      // Simula reprodução de áudio
      console.log(`Playing pronunciation: ${romaji}`)
      // Em uma implementação real, você usaria Web Speech API ou arquivos de áudio
    }
  },
  watch: {
    selectedCategory() {
      this.currentPage = 1
    },
    searchTerm() {
      this.currentPage = 1
    }
  }
}
