export default {
  name: 'TraditionsSection',
  template: `
    <div class="animate-fade-in-up">
      <!-- Header -->
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          🏯 Tradições Japonesas
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Descubra os festivais, cerimônias e tradições que moldaram a cultura japonesa ao longo dos séculos.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap justify-center gap-2 mb-8">
        <button 
          v-for="category in categories" 
          :key="category.id"
          @click="activeCategory = category.id"
          :class="[
            'px-4 py-2 rounded-full transition-all duration-300',
            activeCategory === category.id 
              ? 'bg-red-500 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
          ]"
        >
          {{ category.icon }} {{ category.name }}
        </button>
      </div>

      <!-- Traditions Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="tradition in filteredTraditions" 
          :key="tradition.id"
          class="bg-white rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer"
          @click="selectedTradition = tradition"
        >
          <!-- Image -->
          <div class="h-48 bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center">
            <div class="text-6xl">{{ tradition.emoji }}</div>
          </div>
          
          <!-- Content -->
          <div class="p-6">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-xl font-bold text-gray-800">{{ tradition.name }}</h3>
              <span class="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                {{ tradition.season }}
              </span>
            </div>
            <p class="text-sm text-gray-600 mb-3 japanese-text">{{ tradition.japanese }}</p>
            <p class="text-gray-600 text-sm leading-relaxed">{{ tradition.description }}</p>
            
            <!-- Tags -->
            <div class="flex flex-wrap gap-1 mt-4">
              <span 
                v-for="tag in tradition.tags" 
                :key="tag"
                class="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal for Tradition Details -->
      <div 
        v-if="selectedTradition" 
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        @click="selectedTradition = null"
      >
        <div 
          class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          @click.stop
        >
          <!-- Modal Header -->
          <div class="p-6 border-b">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-2xl font-bold text-gray-800">{{ selectedTradition.name }}</h3>
                <p class="text-gray-600 japanese-text">{{ selectedTradition.japanese }}</p>
              </div>
              <button 
                @click="selectedTradition = null"
                class="p-2 hover:bg-gray-100 rounded-full"
              >
                <i class="fas fa-times text-gray-500"></i>
              </button>
            </div>
          </div>
          
          <!-- Modal Content -->
          <div class="p-6">
            <div class="text-center mb-6">
              <div class="text-8xl mb-4">{{ selectedTradition.emoji }}</div>
              <div class="flex items-center justify-center space-x-4 text-sm text-gray-600">
                <span><i class="fas fa-calendar mr-1"></i>{{ selectedTradition.season }}</span>
                <span><i class="fas fa-map-marker-alt mr-1"></i>{{ selectedTradition.location }}</span>
              </div>
            </div>
            
            <div class="space-y-4">
              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Descrição</h4>
                <p class="text-gray-600 leading-relaxed">{{ selectedTradition.fullDescription }}</p>
              </div>
              
              <div>
                <h4 class="font-semibold text-gray-800 mb-2">História</h4>
                <p class="text-gray-600 leading-relaxed">{{ selectedTradition.history }}</p>
              </div>
              
              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Como Participar</h4>
                <p class="text-gray-600 leading-relaxed">{{ selectedTradition.howToParticipate }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      activeCategory: 'all',
      selectedTradition: null,
      categories: [
        { id: 'all', name: 'Todas', icon: '🎌' },
        { id: 'festivals', name: 'Festivais', icon: '🎊' },
        { id: 'ceremonies', name: 'Cerimônias', icon: '🙏' },
        { id: 'arts', name: 'Artes', icon: '🎨' },
        { id: 'seasonal', name: 'Sazonais', icon: '🌸' }
      ],
      traditions: [
        {
          id: 1,
          name: 'Hanami',
          japanese: '花見',
          category: 'seasonal',
          season: 'Primavera',
          location: 'Todo o Japão',
          emoji: '🌸',
          description: 'Contemplação das flores de cerejeira em flor.',
          fullDescription: 'Hanami é uma das tradições mais queridas do Japão, onde pessoas se reúnem para contemplar e celebrar a beleza efêmera das flores de cerejeira (sakura). Esta prática simboliza a natureza transitória da vida.',
          history: 'A tradição do Hanami começou durante o período Nara (710-794) com a contemplação das flores de ameixeira, mas gradualmente se focou nas cerejeiras durante o período Heian (794-1185).',
          howToParticipate: 'Visite parques famosos como Ueno ou Shinjuku Gyoen em Tóquio durante a temporada de sakura (março-maio). Traga uma esteira, comida e bebida para um piquenique sob as árvores.',
          tags: ['Natureza', 'Primavera', 'Família']
        },
        {
          id: 2,
          name: 'Matsuri',
          japanese: '祭り',
          category: 'festivals',
          season: 'Verão',
          location: 'Diversas cidades',
          emoji: '🎊',
          description: 'Festivais tradicionais com danças, comida e fogos de artifício.',
          fullDescription: 'Matsuri são festivais tradicionais japoneses que celebram divindades xintoístas, mudanças sazonais ou eventos históricos. Cada região tem seus próprios matsuri únicos.',
          history: 'Os matsuri têm origem nas práticas religiosas xintoístas e budistas, servindo como forma de agradecer aos deuses pela colheita e pedir proteção.',
          howToParticipate: 'Use yukata (quimono de verão), experimente comidas de rua como takoyaki e yakitori, e participe das danças tradicionais como o bon odori.',
          tags: ['Festival', 'Comunidade', 'Tradição']
        },
        {
          id: 3,
          name: 'Chanoyu',
          japanese: '茶の湯',
          category: 'ceremonies',
          season: 'Todo ano',
          location: 'Casas de chá',
          emoji: '🍵',
          description: 'Cerimônia do chá tradicional japonesa.',
          fullDescription: 'Chanoyu, também conhecida como Sadō ou Chadō, é uma forma de arte que envolve a preparação e apresentação cerimonial do matcha (chá verde em pó).',
          history: 'Desenvolvida no século XVI por Sen no Rikyū, a cerimônia do chá incorpora princípios zen de harmonia, respeito, pureza e tranquilidade.',
          howToParticipate: 'Participe de uma cerimônia em uma casa de chá tradicional, aprenda os movimentos precisos e medite sobre os princípios wa-kei-sei-jaku.',
          tags: ['Zen', 'Meditação', 'Arte']
        },
        {
          id: 4,
          name: 'Ikebana',
          japanese: '生け花',
          category: 'arts',
          season: 'Todo ano',
          location: 'Escolas de arte',
          emoji: '🌺',
          description: 'Arte japonesa de arranjo floral.',
          fullDescription: 'Ikebana é a arte japonesa de arranjo floral que enfatiza a harmonia, o equilíbrio e a simplicidade. Cada arranjo conta uma história através da forma e espaço.',
          history: 'Originada no século VI como oferendas budistas, evoluiu para uma forma de arte sofisticada com várias escolas como Ikenobo, Ohara e Sogetsu.',
          howToParticipate: 'Inscreva-se em aulas de ikebana, aprenda sobre as diferentes escolas e pratique os princípios de assimetria e espaço negativo.',
          tags: ['Arte', 'Natureza', 'Estética']
        },
        {
          id: 5,
          name: 'Omamori',
          japanese: 'お守り',
          category: 'ceremonies',
          season: 'Todo ano',
          location: 'Templos e santuários',
          emoji: '🧿',
          description: 'Amuletos de proteção vendidos em templos.',
          fullDescription: 'Omamori são amuletos japoneses tradicionalmente vendidos em templos xintoístas e budistas. Cada um oferece proteção específica como saúde, amor ou sucesso acadêmico.',
          history: 'A tradição dos omamori remonta ao período Heian, quando as pessoas começaram a carregar pequenos objetos sagrados para proteção espiritual.',
          howToParticipate: 'Visite templos como Sensoji ou Meiji Jinja, escolha um omamori específico para suas necessidades e carregue-o com você por um ano.',
          tags: ['Proteção', 'Espiritualidade', 'Tradição']
        },
        {
          id: 6,
          name: 'Momijigari',
          japanese: '紅葉狩り',
          category: 'seasonal',
          season: 'Outono',
          location: 'Montanhas e parques',
          emoji: '🍁',
          description: 'Contemplação das folhas de outono.',
          fullDescription: 'Momijigari é a tradição de contemplar e apreciar as cores vibrantes das folhas de outono, especialmente as folhas de bordo (momiji) que ficam vermelhas.',
          history: 'Similar ao hanami, esta tradição celebra a beleza sazonal e a impermanência da natureza, conceitos centrais na estética japonesa.',
          howToParticipate: 'Visite locais famosos como Kyoto, Nikko ou o Monte Fuji durante novembro, quando as cores estão mais vibrantes.',
          tags: ['Natureza', 'Outono', 'Contemplação']
        }
      ]
    }
  },
  computed: {
    filteredTraditions() {
      if (this.activeCategory === 'all') {
        return this.traditions
      }
      return this.traditions.filter(tradition => tradition.category === this.activeCategory)
    }
  }
}
