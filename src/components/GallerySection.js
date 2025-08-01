export default {
  name: 'GallerySection',
  template: `
    <div class="animate-fade-in-up">
      <!-- Header -->
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          🎨 Galeria Cultural
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Explore a rica arte, arquitetura e paisagens que definem a estética japonesa através dos séculos.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap justify-center gap-2 mb-8">
        <button 
          v-for="category in categories" 
          :key="category.id"
          @click="activeCategory = category.id"
          :class="[
            'px-4 py-2 rounded-full transition-all duration-300 flex items-center space-x-2',
            activeCategory === category.id 
              ? 'bg-purple-500 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
          ]"
        >
          <span>{{ category.icon }}</span>
          <span>{{ category.name }}</span>
        </button>
      </div>

      <!-- View Toggle -->
      <div class="flex justify-center mb-6">
        <div class="bg-white rounded-lg shadow p-1 flex">
          <button 
            @click="viewMode = 'grid'"
            :class="[
              'px-4 py-2 rounded-md transition-all',
              viewMode === 'grid' ? 'bg-purple-500 text-white' : 'text-gray-600 hover:bg-gray-100'
            ]"
          >
            <i class="fas fa-th mr-2"></i>Grade
          </button>
          <button 
            @click="viewMode = 'masonry'"
            :class="[
              'px-4 py-2 rounded-md transition-all',
              viewMode === 'masonry' ? 'bg-purple-500 text-white' : 'text-gray-600 hover:bg-gray-100'
            ]"
          >
            <i class="fas fa-columns mr-2"></i>Mosaico
          </button>
        </div>
      </div>

      <!-- Gallery Grid -->
      <div :class="[
        'gap-6 mb-8',
        viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'columns-1 md:columns-2 lg:columns-3'
      ]">
        <div 
          v-for="item in filteredItems" 
          :key="item.id"
          :class="[
            'bg-white rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer',
            viewMode === 'masonry' ? 'break-inside-avoid mb-6' : ''
          ]"
          @click="openModal(item)"
        >
          <!-- Image Placeholder -->
          <div 
            :class="[
              'flex items-center justify-center text-white relative overflow-hidden',
              item.bgClass,
              viewMode === 'grid' ? 'h-64' : 'h-' + (200 + Math.random() * 100)
            ]"
          >
            <div class="text-6xl md:text-8xl opacity-80">{{ item.emoji }}</div>
            <div class="absolute inset-0 bg-black bg-opacity-20"></div>
            <div class="absolute top-4 right-4">
              <span class="bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-xs">
                {{ item.period }}
              </span>
            </div>
          </div>
          
          <!-- Content -->
          <div class="p-6">
            <div class="flex items-start justify-between mb-3">
              <div>
                <h3 class="text-xl font-bold text-gray-800">{{ item.title }}</h3>
                <p class="text-sm text-gray-600 japanese-text">{{ item.japanese }}</p>
              </div>
              <button 
                @click.stop="toggleFavorite(item.id)"
                :class="[
                  'p-2 rounded-full transition-all',
                  favorites.includes(item.id) 
                    ? 'text-red-500 bg-red-50' 
                    : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                ]"
              >
                <i class="fas fa-heart"></i>
              </button>
            </div>
            
            <p class="text-gray-600 text-sm leading-relaxed mb-4">{{ item.description }}</p>
            
            <!-- Tags -->
            <div class="flex flex-wrap gap-1 mb-4">
              <span 
                v-for="tag in item.tags" 
                :key="tag"
                class="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full"
              >
                {{ tag }}
              </span>
            </div>
            
            <!-- Location and Date -->
            <div class="flex items-center justify-between text-xs text-gray-500">
              <span><i class="fas fa-map-marker-alt mr-1"></i>{{ item.location }}</span>
              <span><i class="fas fa-calendar mr-1"></i>{{ item.period }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More Button -->
      <div v-if="hasMoreItems" class="text-center">
        <button 
          @click="loadMore"
          class="px-8 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all duration-300"
        >
          <i class="fas fa-plus mr-2"></i>
          Carregar Mais
        </button>
      </div>

      <!-- Modal -->
      <div 
        v-if="selectedItem" 
        class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
        @click="closeModal"
      >
        <div 
          class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          @click.stop
        >
          <!-- Modal Header -->
          <div class="relative">
            <div 
              :class="['h-64 md:h-80 flex items-center justify-center text-white relative', selectedItem.bgClass]"
            >
              <div class="text-8xl md:text-9xl opacity-90">{{ selectedItem.emoji }}</div>
              <div class="absolute inset-0 bg-black bg-opacity-30"></div>
              <button 
                @click="closeModal"
                class="absolute top-4 right-4 p-2 bg-white bg-opacity-20 rounded-full text-white hover:bg-opacity-30 transition-all"
              >
                <i class="fas fa-times"></i>
              </button>
            </div>
          </div>
          
          <!-- Modal Content -->
          <div class="p-8">
            <div class="mb-6">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <h3 class="text-3xl font-bold text-gray-800 mb-2">{{ selectedItem.title }}</h3>
                  <p class="text-lg text-gray-600 japanese-text">{{ selectedItem.japanese }}</p>
                </div>
                <button 
                  @click="toggleFavorite(selectedItem.id)"
                  :class="[
                    'p-3 rounded-full transition-all',
                    favorites.includes(selectedItem.id) 
                      ? 'text-red-500 bg-red-50' 
                      : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                  ]"
                >
                  <i class="fas fa-heart text-xl"></i>
                </button>
              </div>
              
              <div class="flex items-center space-x-6 text-sm text-gray-600 mb-6">
                <span><i class="fas fa-map-marker-alt mr-2"></i>{{ selectedItem.location }}</span>
                <span><i class="fas fa-calendar mr-2"></i>{{ selectedItem.period }}</span>
                <span><i class="fas fa-tag mr-2"></i>{{ selectedItem.category }}</span>
              </div>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 class="text-xl font-semibold text-gray-800 mb-4">Descrição</h4>
                <p class="text-gray-600 leading-relaxed mb-6">{{ selectedItem.fullDescription }}</p>
                
                <h4 class="text-xl font-semibold text-gray-800 mb-4">História</h4>
                <p class="text-gray-600 leading-relaxed">{{ selectedItem.history }}</p>
              </div>
              
              <div>
                <h4 class="text-xl font-semibold text-gray-800 mb-4">Características</h4>
                <ul class="space-y-2 mb-6">
                  <li v-for="feature in selectedItem.features" :key="feature" class="flex items-start">
                    <i class="fas fa-check text-green-500 mr-2 mt-1"></i>
                    <span class="text-gray-600">{{ feature }}</span>
                  </li>
                </ul>
                
                <h4 class="text-xl font-semibold text-gray-800 mb-4">Influência Cultural</h4>
                <p class="text-gray-600 leading-relaxed">{{ selectedItem.culturalImpact }}</p>
              </div>
            </div>
            
            <!-- Tags -->
            <div class="mt-8">
              <h4 class="text-lg font-semibold text-gray-800 mb-3">Tags</h4>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="tag in selectedItem.tags" 
                  :key="tag"
                  class="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Favorites Section -->
      <div v-if="favorites.length > 0" class="mt-16">
        <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
          ❤️ Seus Favoritos
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="favoriteId in favorites.slice(0, 4)" 
            :key="favoriteId"
            class="bg-white rounded-lg shadow p-4 cursor-pointer card-hover"
            @click="openModal(getItemById(favoriteId))"
          >
            <div :class="['h-24 rounded-lg flex items-center justify-center text-3xl text-white mb-3', getItemById(favoriteId).bgClass]">
              {{ getItemById(favoriteId).emoji }}
            </div>
            <h4 class="font-semibold text-gray-800 text-sm">{{ getItemById(favoriteId).title }}</h4>
          </div>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      activeCategory: 'all',
      viewMode: 'grid',
      selectedItem: null,
      itemsToShow: 9,
      favorites: JSON.parse(localStorage.getItem('galleryFavorites') || '[]'),
      categories: [
        { id: 'all', name: 'Todos', icon: '🎌' },
        { id: 'architecture', name: 'Arquitetura', icon: '🏯' },
        { id: 'art', name: 'Arte', icon: '🎨' },
        { id: 'gardens', name: 'Jardins', icon: '🌸' },
        { id: 'temples', name: 'Templos', icon: '⛩️' },
        { id: 'modern', name: 'Moderno', icon: '🏙️' }
      ],
      items: [
        {
          id: 1,
          title: 'Castelo de Himeji',
          japanese: '姫路城',
          category: 'architecture',
          period: 'Século XIV',
          location: 'Himeji, Hyogo',
          emoji: '🏯',
          bgClass: 'bg-gradient-to-br from-gray-600 to-gray-800',
          description: 'Considerado o mais belo castelo original do Japão, conhecido como "Garça Branca".',
          fullDescription: 'O Castelo de Himeji é uma obra-prima da arquitetura japonesa de madeira, construído no século XIV e expandido no século XVII. Sua estrutura complexa de seis andares e sistema defensivo sofisticado o tornam único no mundo.',
          history: 'Construído inicialmente em 1333, foi reconstruído e expandido por Ikeda Terumasa entre 1601-1609. Sobreviveu a bombardeios da Segunda Guerra Mundial e terremotos, sendo designado Patrimônio Mundial da UNESCO em 1993.',
          features: [
            'Estrutura inteiramente de madeira',
            'Sistema defensivo em espiral',
            'Arquitetura anti-sísmica tradicional',
            'Preservação original excepcional'
          ],
          culturalImpact: 'Representa o auge da arquitetura defensiva japonesa e influenciou o design de castelos em todo o país. É símbolo da engenhosidade e estética japonesa.',
          tags: ['UNESCO', 'Arquitetura', 'História', 'Patrimônio']
        },
        {
          id: 2,
          title: 'Jardim Zen de Ryoan-ji',
          japanese: '龍安寺',
          category: 'gardens',
          period: 'Século XV',
          location: 'Kyoto',
          emoji: '🪨',
          bgClass: 'bg-gradient-to-br from-amber-400 to-orange-600',
          description: 'Famoso jardim de pedras zen que representa a essência da estética japonesa.',
          fullDescription: 'O jardim de pedras de Ryoan-ji é considerado uma das maiores realizações da cultura japonesa. Consiste em 15 pedras cuidadosamente posicionadas em cascalho branco rastreado, criando um espaço de contemplação e meditação.',
          history: 'Criado no final do século XV durante o período Muromachi, o jardim reflete os princípios zen de simplicidade e contemplação. Sua autoria permanece misteriosa, adicionando ao seu fascínio.',
          features: [
            'Design minimalista extremo',
            'Composição assimétrica perfeita',
            'Perspectiva que nunca mostra todas as 15 pedras',
            'Simbolismo profundo zen'
          ],
          culturalImpact: 'Influenciou profundamente a arquitetura paisagística mundial e representa a filosofia zen de encontrar o infinito no finito.',
          tags: ['Zen', 'Meditação', 'Minimalismo', 'Kyoto']
        },
        {
          id: 3,
          title: 'Portão Torii de Itsukushima',
          japanese: '厳島神社',
          category: 'temples',
          period: 'Século VI',
          location: 'Miyajima, Hiroshima',
          emoji: '⛩️',
          bgClass: 'bg-gradient-to-br from-red-500 to-red-700',
          description: 'Icônico portão vermelho que parece flutuar sobre o mar durante a maré alta.',
          fullDescription: 'O Torii de Itsukushima é um dos três cenários mais famosos do Japão. Este portão xintoísta de 16 metros de altura cria uma vista espetacular, especialmente durante o pôr do sol, quando parece flutuar sobre as águas da baía de Hiroshima.',
          history: 'O santuário foi estabelecido no século VI, mas o atual torii de madeira data de 1875. A tradição de construir o santuário sobre a água vem da crença de que a ilha inteira era sagrada.',
          features: [
            'Construção sobre a água',
            'Madeira de cânfora resistente',
            'Altura de 16 metros',
            'Efeito visual único com as marés'
          ],
          culturalImpact: 'Símbolo do xintoísmo e da harmonia entre natureza e espiritualidade, inspirou incontáveis obras de arte e é reconhecido mundialmente como ícone do Japão.',
          tags: ['Xintoísmo', 'Patrimônio', 'Natureza', 'Espiritual']
        },
        {
          id: 4,
          title: 'Arte Ukiyo-e',
          japanese: '浮世絵',
          category: 'art',
          period: 'Séculos XVII-XIX',
          location: 'Edo (Tóquio)',
          emoji: '🌊',
          bgClass: 'bg-gradient-to-br from-blue-400 to-blue-600',
          description: 'Estilo de gravura que capturou a vida urbana e paisagens do período Edo.',
          fullDescription: 'Ukiyo-e, literalmente "imagens do mundo flutuante", foi uma forma de arte que documentou a vida urbana, atores de kabuki, cortesãs e paisagens durante o período Edo. Artistas como Hokusai e Hiroshige criaram obras que influenciaram o impressionismo europeu.',
          history: 'Desenvolvido no século XVII, o ukiyo-e floresceu até o século XIX. A técnica de xilogravura permitiu a produção em massa, tornando a arte acessível às classes populares pela primeira vez na história japonesa.',
          features: [
            'Técnica de xilogravura colorida',
            'Temas da vida cotidiana',
            'Perspectiva única japonesa',
            'Influência no impressionismo ocidental'
          ],
          culturalImpact: 'Revolucionou a arte popular japonesa e influenciou profundamente artistas ocidentais como Van Gogh e Monet, criando uma ponte cultural entre Oriente e Ocidente.',
          tags: ['Arte', 'Gravura', 'Cultura Popular', 'Influência Global']
        },
        {
          id: 5,
          title: 'Templo Kinkaku-ji',
          japanese: '金閣寺',
          category: 'temples',
          period: 'Século XIV',
          location: 'Kyoto',
          emoji: '🏛️',
          bgClass: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
          description: 'O famoso "Pavilhão Dourado" refletido em um lago sereno.',
          fullDescription: 'Kinkaku-ji, oficialmente conhecido como Rokuon-ji, é um templo zen budista cujos dois andares superiores são completamente cobertos com folhas de ouro. Sua imagem refletida no lago circundante cria uma das vistas mais fotografadas do Japão.',
          history: 'Originalmente construído em 1397 como villa de aposentadoria do shogun Ashikaga Yoshimitsu, foi convertido em templo zen após sua morte. O edifício atual é uma reconstrução de 1955, após o original ter sido incendiado em 1950.',
          features: [
            'Cobertura de folhas de ouro puro',
            'Arquitetura de três estilos diferentes',
            'Jardim paisagístico circundante',
            'Reflexo perfeito no lago'
          ],
          culturalImpact: 'Representa a síntese perfeita entre arquitetura, natureza e espiritualidade budista, sendo um dos símbolos mais reconhecidos da cultura japonesa mundial.',
          tags: ['Budismo', 'Ouro', 'Reflexão', 'Kyoto']
        },
        {
          id: 6,
          title: 'Torre de Tóquio',
          japanese: '東京タワー',
          category: 'modern',
          period: '1958',
          location: 'Tóquio',
          emoji: '🗼',
          bgClass: 'bg-gradient-to-br from-red-400 to-pink-500',
          description: 'Símbolo da modernização do Japão pós-guerra, inspirada na Torre Eiffel.',
          fullDescription: 'A Torre de Tóquio, com 333 metros de altura, foi construída como símbolo da recuperação econômica do Japão após a Segunda Guerra Mundial. Servindo como torre de transmissão, tornou-se um ícone da modernidade japonesa.',
          history: 'Inaugurada em 1958, foi a estrutura mais alta do Japão até 2012. Sua construção marcou o início do milagre econômico japonês e representou a aspiração do país de se juntar às nações desenvolvidas.',
          features: [
            'Estrutura de aço pintada de vermelho e branco',
            'Dois observatórios públicos',
            'Iluminação LED moderna',
            'Símbolo da modernização japonesa'
          ],
          culturalImpact: 'Representa a transformação do Japão de nação devastada pela guerra para potência econômica moderna, inspirando gerações de japoneses e aparecendo em inúmeras obras de ficção.',
          tags: ['Modernidade', 'Símbolo', 'Tecnologia', 'Pós-guerra']
        },
        {
          id: 7,
          title: 'Jardim de Kenroku-en',
          japanese: '兼六園',
          category: 'gardens',
          period: 'Século XVII',
          location: 'Kanazawa',
          emoji: '🌸',
          bgClass: 'bg-gradient-to-br from-green-400 to-green-600',
          description: 'Um dos três jardins mais belos do Japão, famoso por suas lanternas de pedra.',
          fullDescription: 'Kenroku-en é considerado um dos três jardins paisagísticos mais belos do Japão. Seu nome significa "jardim que combina seis atributos", referindo-se aos seis elementos essenciais de um jardim perfeito segundo a estética chinesa.',
          history: 'Desenvolvido ao longo de dois séculos pela família Maeda, começando no século XVII. Cada geração de senhores feudais contribuiu para sua expansão e refinamento, criando um jardim que representa a evolução da arte paisagística japonesa.',
          features: [
            'Lanterna Kotoji-tōrō icônica',
            'Mais de 8.750 árvores',
            'Sistema de irrigação engenhoso',
            'Beleza sazonal durante todo o ano'
          ],
          culturalImpact: 'Estabeleceu padrões para o design de jardins japoneses e influenciou a criação de jardins similares em todo o mundo, representando a harmonia perfeita entre arte e natureza.',
          tags: ['Paisagismo', 'Tradição', 'Natureza', 'Estética']
        },
        {
          id: 8,
          title: 'Arquitetura de Tadao Ando',
          japanese: '安藤忠雄',
          category: 'modern',
          period: 'Século XX-XXI',
          location: 'Várias cidades',
          emoji: '🏢',
          bgClass: 'bg-gradient-to-br from-gray-500 to-gray-700',
          description: 'Arquitetura contemporânea que combina concreto, luz e espaço zen.',
          fullDescription: 'Tadao Ando revolucionou a arquitetura moderna japonesa com seu uso distintivo de concreto aparente, criando espaços que combinam simplicidade zen com geometria moderna. Suas obras integram perfeitamente luz natural, água e vegetação.',
          history: 'Autodidata, Ando começou sua carreira nos anos 1970 e ganhou reconhecimento internacional com projetos como a Igreja da Luz (1989). Recebeu o Prêmio Pritzker em 1995, sendo o segundo japonês a receber esta honra.',
          features: [
            'Uso magistral do concreto aparente',
            'Integração com elementos naturais',
            'Geometria simples e poderosa',
            'Jogo dramático de luz e sombra'
          ],
          culturalImpact: 'Redefiniu a arquitetura japonesa contemporânea, influenciando uma geração de arquitetos mundiais e demonstrando como tradições zen podem ser expressas através da arquitetura moderna.',
          tags: ['Arquitetura Moderna', 'Concreto', 'Minimalismo', 'Prêmio Pritzker']
        },
        {
          id: 9,
          title: 'Cerâmica Raku',
          japanese: '楽焼',
          category: 'art',
          period: 'Século XVI',
          location: 'Kyoto',
          emoji: '🏺',
          bgClass: 'bg-gradient-to-br from-orange-400 to-red-500',
          description: 'Técnica de cerâmica intimamente ligada à cerimônia do chá japonesa.',
          fullDescription: 'A cerâmica Raku foi desenvolvida especificamente para a cerimônia do chá, enfatizando a simplicidade, irregularidade e beleza natural. Cada peça é única, refletindo os princípios zen de imperfeição e impermanência.',
          history: 'Criada no século XVI por Chōjirō sob orientação do mestre do chá Sen no Rikyū, a técnica Raku revolucionou a cerâmica japonesa ao valorizar a simplicidade sobre a perfeição técnica.',
          features: [
            'Queima em baixa temperatura',
            'Formas irregulares intencionais',
            'Esmaltes únicos e imprevisíveis',
            'Filosofia wabi-sabi incorporada'
          ],
          culturalImpact: 'Influenciou profundamente a cerâmica mundial, especialmente no Ocidente, onde a estética Raku se tornou sinônimo de arte cerâmica contemplativa e expressiva.',
          tags: ['Cerâmica', 'Chá', 'Wabi-sabi', 'Artesanato']
        }
      ]
    }
  },
  computed: {
    filteredItems() {
      let filtered = this.items
      if (this.activeCategory !== 'all') {
        filtered = filtered.filter(item => item.category === this.activeCategory)
      }
      return filtered.slice(0, this.itemsToShow)
    },
    hasMoreItems() {
      let totalFiltered = this.items
      if (this.activeCategory !== 'all') {
        totalFiltered = totalFiltered.filter(item => item.category === this.activeCategory)
      }
      return this.itemsToShow < totalFiltered.length
    }
  },
  methods: {
    openModal(item) {
      this.selectedItem = item
      document.body.style.overflow = 'hidden'
    },
    closeModal() {
      this.selectedItem = null
      document.body.style.overflow = 'auto'
    },
    toggleFavorite(itemId) {
      const index = this.favorites.indexOf(itemId)
      if (index > -1) {
        this.favorites.splice(index, 1)
      } else {
        this.favorites.push(itemId)
      }
      localStorage.setItem('galleryFavorites', JSON.stringify(this.favorites))
    },
    loadMore() {
      this.itemsToShow += 6
    },
    getItemById(id) {
      return this.items.find(item => item.id === id)
    }
  },
  watch: {
    activeCategory() {
      this.itemsToShow = 9
    }
  }
}
