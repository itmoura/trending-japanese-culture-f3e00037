export default {
  name: 'EtiquetteSection',
  template: `
    <div class="animate-fade-in-up">
      <!-- Header -->
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          🙇 Etiqueta Japonesa
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Aprenda as regras de etiqueta e comportamento social que são fundamentais na cultura japonesa.
        </p>
      </div>

      <!-- Interactive Scenarios -->
      <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h3 class="text-xl font-bold text-gray-800 mb-4">🎭 Cenários Interativos</h3>
        <p class="text-gray-600 mb-6">Escolha uma situação para aprender a etiqueta apropriada:</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button 
            v-for="scenario in scenarios" 
            :key="scenario.id"
            @click="activeScenario = scenario"
            :class="[
              'p-4 rounded-lg border-2 transition-all duration-300 text-center',
              activeScenario?.id === scenario.id 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
            ]"
          >
            <div class="text-3xl mb-2">{{ scenario.emoji }}</div>
            <div class="font-semibold text-gray-800">{{ scenario.name }}</div>
          </button>
        </div>
      </div>

      <!-- Scenario Details -->
      <div v-if="activeScenario" class="bg-white rounded-xl shadow-lg p-8 mb-8">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center space-x-4">
            <div class="text-5xl">{{ activeScenario.emoji }}</div>
            <div>
              <h3 class="text-2xl font-bold text-gray-800">{{ activeScenario.name }}</h3>
              <p class="text-gray-600">{{ activeScenario.description }}</p>
            </div>
          </div>
          <button 
            @click="activeScenario = null"
            class="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full"
          >
            <i class="fas fa-times"></i>
          </button>
        </div>

        <!-- Do's and Don'ts -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Do's -->
          <div>
            <h4 class="text-lg font-semibold text-green-600 mb-4 flex items-center">
              <i class="fas fa-check-circle mr-2"></i>
              O que FAZER
            </h4>
            <div class="space-y-3">
              <div 
                v-for="item in activeScenario.dos" 
                :key="item"
                class="flex items-start space-x-3 p-3 bg-green-50 rounded-lg"
              >
                <i class="fas fa-check text-green-500 mt-1"></i>
                <span class="text-gray-700">{{ item }}</span>
              </div>
            </div>
          </div>

          <!-- Don'ts -->
          <div>
            <h4 class="text-lg font-semibold text-red-600 mb-4 flex items-center">
              <i class="fas fa-times-circle mr-2"></i>
              O que NÃO FAZER
            </h4>
            <div class="space-y-3">
              <div 
                v-for="item in activeScenario.donts" 
                :key="item"
                class="flex items-start space-x-3 p-3 bg-red-50 rounded-lg"
              >
                <i class="fas fa-times text-red-500 mt-1"></i>
                <span class="text-gray-700">{{ item }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Cultural Context -->
        <div class="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <h4 class="font-semibold text-blue-800 mb-2 flex items-center">
            <i class="fas fa-info-circle mr-2"></i>
            Contexto Cultural
          </h4>
          <p class="text-blue-700">{{ activeScenario.culturalContext }}</p>
        </div>
      </div>

      <!-- Etiquette Categories -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div 
          v-for="category in etiquetteCategories" 
          :key="category.id"
          class="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
        >
          <!-- Header -->
          <div :class="['p-6 text-white', category.bgClass]">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-4xl mb-2">{{ category.emoji }}</div>
                <h3 class="text-xl font-bold">{{ category.name }}</h3>
              </div>
              <div class="text-right">
                <div class="text-2xl font-bold">{{ category.rules.length }}</div>
                <div class="text-sm opacity-90">regras</div>
              </div>
            </div>
          </div>
          
          <!-- Content -->
          <div class="p-6">
            <p class="text-gray-600 text-sm mb-4">{{ category.description }}</p>
            
            <!-- Rules Preview -->
            <div class="space-y-2">
              <div 
                v-for="(rule, index) in category.rules.slice(0, 3)" 
                :key="index"
                class="flex items-start space-x-2 text-sm"
              >
                <i class="fas fa-circle text-gray-300 text-xs mt-2"></i>
                <span class="text-gray-700">{{ rule }}</span>
              </div>
              <div v-if="category.rules.length > 3" class="text-xs text-gray-500 italic">
                +{{ category.rules.length - 3 }} mais regras...
              </div>
            </div>
            
            <!-- Expand Button -->
            <button 
              @click="toggleCategory(category.id)"
              class="mt-4 w-full py-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              {{ expandedCategories.includes(category.id) ? 'Ver menos' : 'Ver todas as regras' }}
              <i :class="['fas ml-1', expandedCategories.includes(category.id) ? 'fa-chevron-up' : 'fa-chevron-down']"></i>
            </button>
          </div>
          
          <!-- Expanded Content -->
          <div v-if="expandedCategories.includes(category.id)" class="px-6 pb-6">
            <div class="border-t pt-4">
              <div class="space-y-3">
                <div 
                  v-for="(rule, index) in category.rules.slice(3)" 
                  :key="index"
                  class="flex items-start space-x-2 text-sm"
                >
                  <i class="fas fa-circle text-gray-300 text-xs mt-2"></i>
                  <span class="text-gray-700">{{ rule }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Etiquette Quiz -->
      <div class="bg-white rounded-xl shadow-lg p-8">
        <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
          🧠 Teste de Etiqueta
        </h3>
        
        <div v-if="!quizStarted" class="text-center">
          <p class="text-gray-600 mb-6">
            Teste seus conhecimentos sobre etiqueta japonesa com perguntas práticas!
          </p>
          <button 
            @click="startEtiquetteQuiz"
            class="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300"
          >
            <i class="fas fa-play mr-2"></i>
            Iniciar Teste
          </button>
        </div>

        <div v-else-if="!quizCompleted" class="max-w-2xl mx-auto">
          <!-- Progress -->
          <div class="mb-6">
            <div class="flex justify-between text-sm text-gray-600 mb-2">
              <span>Pergunta {{ currentQuizQuestion + 1 }} de {{ quizQuestions.length }}</span>
              <span>{{ Math.round(((currentQuizQuestion + 1) / quizQuestions.length) * 100) }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                class="bg-green-500 h-2 rounded-full transition-all duration-300"
                :style="{ width: ((currentQuizQuestion + 1) / quizQuestions.length) * 100 + '%' }"
              ></div>
            </div>
          </div>

          <!-- Question -->
          <div class="text-center mb-8">
            <div class="text-5xl mb-4">{{ quizQuestions[currentQuizQuestion].emoji }}</div>
            <h4 class="text-xl font-bold text-gray-800 mb-4">
              {{ quizQuestions[currentQuizQuestion].question }}
            </h4>
            <p class="text-gray-600">{{ quizQuestions[currentQuizQuestion].context }}</p>
          </div>

          <!-- Options -->
          <div class="space-y-3 mb-6">
            <button 
              v-for="(option, index) in quizQuestions[currentQuizQuestion].options" 
              :key="index"
              @click="selectQuizAnswer(index)"
              :disabled="quizAnswerSelected"
              :class="[
                'w-full p-4 text-left rounded-lg border-2 transition-all duration-300',
                quizAnswerSelected 
                  ? (index === quizQuestions[currentQuizQuestion].correct 
                      ? 'border-green-500 bg-green-50 text-green-700' 
                      : (index === selectedQuizAnswer 
                          ? 'border-red-500 bg-red-50 text-red-700' 
                          : 'border-gray-200 bg-gray-50 text-gray-500'))
                  : 'border-gray-200 hover:border-green-300 hover:bg-green-50 cursor-pointer'
              ]"
            >
              {{ option }}
            </button>
          </div>

          <!-- Explanation -->
          <div v-if="quizAnswerSelected" class="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p class="text-blue-700">{{ quizQuestions[currentQuizQuestion].explanation }}</p>
          </div>

          <!-- Next Button -->
          <div v-if="quizAnswerSelected" class="text-center">
            <button 
              @click="nextQuizQuestion"
              class="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300"
            >
              {{ currentQuizQuestion < quizQuestions.length - 1 ? 'Próxima' : 'Finalizar' }}
              <i class="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>

        <!-- Quiz Results -->
        <div v-else class="text-center">
          <div class="text-6xl mb-4">{{ getQuizResultEmoji() }}</div>
          <h4 class="text-2xl font-bold text-gray-800 mb-4">Teste Concluído!</h4>
          <div class="text-4xl font-bold text-green-600 mb-2">{{ quizScore }}/{{ quizQuestions.length }}</div>
          <p class="text-gray-600 mb-6">{{ getQuizResultMessage() }}</p>
          
          <button 
            @click="resetEtiquetteQuiz"
            class="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300"
          >
            <i class="fas fa-redo mr-2"></i>
            Refazer Teste
          </button>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      activeScenario: null,
      expandedCategories: [],
      quizStarted: false,
      quizCompleted: false,
      currentQuizQuestion: 0,
      selectedQuizAnswer: null,
      quizAnswerSelected: false,
      quizScore: 0,
      scenarios: [
        {
          id: 'business',
          name: 'Reunião de Negócios',
          emoji: '💼',
          description: 'Como se comportar em um ambiente corporativo japonês',
          dos: [
            'Chegue 10-15 minutos antes do horário',
            'Troque cartões de visita com as duas mãos',
            'Faça uma reverência ao receber o cartão',
            'Leia o cartão cuidadosamente antes de guardá-lo',
            'Use linguagem formal (keigo)',
            'Espere ser apresentado antes de falar'
          ],
          donts: [
            'Não escreva no cartão de visita',
            'Não coloque o cartão no bolso traseiro',
            'Não interrompa apresentações',
            'Não seja muito direto nas negociações',
            'Não recuse convites para beber após o trabalho',
            'Não critique abertamente ideias'
          ],
          culturalContext: 'No ambiente de negócios japonês, a hierarquia e o respeito são fundamentais. O conceito de "face" (mentsu) é crucial - evite situações que possam causar constrangimento público.'
        },
        {
          id: 'dining',
          name: 'Jantar Tradicional',
          emoji: '🍱',
          description: 'Etiqueta durante refeições japonesas',
          dos: [
            'Diga "Itadakimasu" antes de comer',
            'Diga "Gochisousama" após terminar',
            'Use os hashis corretamente',
            'Faça ruído ao comer macarrão (soba/ramen)',
            'Aceite quando alguém servir bebida',
            'Sirva bebida para outros'
          ],
          donts: [
            'Não espete comida com os hashis',
            'Não passe comida de hashi para hashi',
            'Não deixe hashis em pé no arroz',
            'Não adicione molho de soja no arroz',
            'Não termine toda a bebida de uma vez',
            'Não recuse comida oferecida pelo anfitrião'
          ],
          culturalContext: 'A refeição no Japão é um momento sagrado de gratidão. Os rituais antes e depois de comer expressam respeito pelos ingredientes e por quem preparou a comida.'
        },
        {
          id: 'temple',
          name: 'Visita a Templos',
          emoji: '⛩️',
          description: 'Como se comportar em locais sagrados',
          dos: [
            'Faça uma reverência antes de entrar',
            'Lave as mãos e boca no temizuya',
            'Mantenha voz baixa e comportamento respeitoso',
            'Tire fotos apenas onde permitido',
            'Faça uma pequena doação (saisen)',
            'Vista roupas apropriadas'
          ],
          donts: [
            'Não toque em objetos sagrados',
            'Não entre em áreas restritas',
            'Não use flash ao fotografar',
            'Não fale alto ou ria excessivamente',
            'Não coma ou beba dentro do templo',
            'Não use roupas muito reveladoras'
          ],
          culturalContext: 'Templos e santuários são locais de profunda espiritualidade. O respeito demonstrado reflete a compreensão da importância desses espaços na cultura japonesa.'
        },
        {
          id: 'public',
          name: 'Transporte Público',
          emoji: '🚇',
          description: 'Comportamento em trens e ônibus',
          dos: [
            'Forme filas organizadas',
            'Deixe passageiros saírem primeiro',
            'Ofereça seu assento para idosos/grávidas',
            'Mantenha celular no modo silencioso',
            'Remova mochila em trens lotados',
            'Mantenha conversas em voz baixa'
          ],
          donts: [
            'Não atenda telefone no trem',
            'Não coma alimentos com cheiro forte',
            'Não coloque pés nos assentos',
            'Não empurre para entrar',
            'Não bloqueie portas',
            'Não aplique maquiagem'
          ],
          culturalContext: 'O transporte público japonês funciona com base no respeito mútuo e consideração pelos outros. O silêncio e a ordem são valorizados para manter a harmonia coletiva.'
        }
      ],
      etiquetteCategories: [
        {
          id: 'greetings',
          name: 'Cumprimentos',
          emoji: '🙇',
          bgClass: 'bg-gradient-to-r from-blue-500 to-blue-600',
          description: 'Como cumprimentar adequadamente em diferentes situações',
          rules: [
            'Faça reverência ao cumprimentar (ojigi)',
            'Quanto mais formal, mais profunda a reverência',
            'Mantenha as mãos ao lado do corpo',
            'Evite contato visual direto durante a reverência',
            'Use "Ohayou gozaimasu" pela manhã',
            'Diga "Konnichiwa" durante o dia',
            'Use "Konbanwa" à noite'
          ]
        },
        {
          id: 'gift',
          name: 'Presentes',
          emoji: '🎁',
          bgClass: 'bg-gradient-to-r from-green-500 to-green-600',
          description: 'A arte de dar e receber presentes (omiyage)',
          rules: [
            'Sempre embrulhe presentes cuidadosamente',
            'Use as duas mãos para dar e receber',
            'Não abra presentes na frente de quem deu',
            'Traga omiyage quando voltar de viagem',
            'Evite presentes em números de 4 ou 9',
            'Reciprocidade é importante',
            'Presentes devem ser práticos ou consumíveis'
          ]
        },
        {
          id: 'shoes',
          name: 'Calçados',
          emoji: '👟',
          bgClass: 'bg-gradient-to-r from-purple-500 to-purple-600',
          description: 'Quando e onde tirar os sapatos',
          rules: [
            'Tire sapatos ao entrar em casas',
            'Use chinelos fornecidos pelo anfitrião',
            'Organize sapatos apontando para a saída',
            'Troque para chinelos especiais no banheiro',
            'Não pise no tatami com sapatos',
            'Alguns restaurantes exigem remoção de sapatos',
            'Templos podem ter regras específicas'
          ]
        },
        {
          id: 'communication',
          name: 'Comunicação',
          emoji: '💬',
          bgClass: 'bg-gradient-to-r from-red-500 to-red-600',
          description: 'Como se comunicar respeitosamente',
          rules: [
            'Use linguagem formal com desconhecidos',
            'Evite dizer "não" diretamente',
            'Use expressões indiretas',
            'Respeite períodos de silêncio',
            'Não interrompa quem está falando',
            'Use títulos apropriados (san, sama)',
            'Demonstre que está ouvindo com "hai"'
          ]
        },
        {
          id: 'personal',
          name: 'Espaço Pessoal',
          emoji: '🚶',
          bgClass: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
          description: 'Respeitando o espaço e privacidade dos outros',
          rules: [
            'Mantenha distância física apropriada',
            'Evite contato físico desnecessário',
            'Não aponte com o dedo',
            'Respeite filas e ordem',
            'Não olhe fixamente para pessoas',
            'Mantenha voz baixa em público',
            'Respeite a privacidade alheia'
          ]
        },
        {
          id: 'work',
          name: 'Ambiente de Trabalho',
          emoji: '🏢',
          bgClass: 'bg-gradient-to-r from-indigo-500 to-indigo-600',
          description: 'Etiqueta no ambiente profissional japonês',
          rules: [
            'Chegue sempre no horário ou antes',
            'Cumprimente todos ao chegar',
            'Use keigo (linguagem honorífica)',
            'Participe de atividades em grupo',
            'Não saia antes do chefe',
            'Aceite convites para nomikai',
            'Demonstre dedicação e esforço'
          ]
        }
      ],
      quizQuestions: [
        {
          question: 'Como você deve receber um cartão de visita?',
          emoji: '💳',
          context: 'Em uma reunião de negócios',
          options: [
            'Com uma mão, rapidamente',
            'Com as duas mãos, fazendo reverência',
            'Pegue e coloque no bolso imediatamente',
            'Recuse educadamente'
          ],
          correct: 1,
          explanation: 'Cartões de visita devem ser recebidos com as duas mãos, com uma leve reverência, e lidos cuidadosamente antes de serem guardados respeitosamente.'
        },
        {
          question: 'O que fazer antes de entrar em uma casa japonesa?',
          emoji: '🏠',
          context: 'Visitando a casa de um amigo',
          options: [
            'Entrar diretamente',
            'Tirar os sapatos no genkan',
            'Limpar os pés no tapete',
            'Tocar a campainha várias vezes'
          ],
          correct: 1,
          explanation: 'Sempre tire os sapatos no genkan (entrada) e organize-os apontando para a porta. Use os chinelos fornecidos pelo anfitrião.'
        },
        {
          question: 'Como usar hashis corretamente?',
          emoji: '🥢',
          context: 'Durante uma refeição',
          options: [
            'Deixar em pé no arroz',
            'Passar comida de hashi para hashi',
            'Usar como palitos de dente',
            'Apoiar no hashioki quando não usar'
          ],
          correct: 3,
          explanation: 'Hashis devem ser apoiados no hashioki (suporte) quando não estão sendo usados. Nunca os deixe em pé no arroz, pois lembra rituais funerários.'
        },
        {
          question: 'Qual é a forma apropriada de cumprimentar?',
          emoji: '🙇',
          context: 'Encontrando alguém pela primeira vez',
          options: [
            'Apertar as mãos firmemente',
            'Fazer uma reverência (ojigi)',
            'Acenar com a mão',
            'Dar um abraço'
          ],
          correct: 1,
          explanation: 'A reverência (ojigi) é a forma tradicional e respeitosa de cumprimentar no Japão. A profundidade varia conforme a formalidade da situação.'
        },
        {
          question: 'Como se comportar no transporte público?',
          emoji: '🚇',
          context: 'No trem durante o rush',
          options: [
            'Falar alto no celular',
            'Manter silêncio e evitar ligações',
            'Comer alimentos com cheiro forte',
            'Colocar os pés no assento'
          ],
          correct: 1,
          explanation: 'No transporte público japonês, mantenha o celular no silencioso, evite ligações e conversas altas. O respeito pelos outros passageiros é fundamental.'
        }
      ]
    }
  },
  methods: {
    toggleCategory(categoryId) {
      const index = this.expandedCategories.indexOf(categoryId)
      if (index > -1) {
        this.expandedCategories.splice(index, 1)
      } else {
        this.expandedCategories.push(categoryId)
      }
    },
    startEtiquetteQuiz() {
      this.quizStarted = true
      this.quizCompleted = false
      this.currentQuizQuestion = 0
      this.quizScore = 0
      this.selectedQuizAnswer = null
      this.quizAnswerSelected = false
    },
    selectQuizAnswer(index) {
      if (this.quizAnswerSelected) return
      
      this.selectedQuizAnswer = index
      this.quizAnswerSelected = true
      
      if (index === this.quizQuestions[this.currentQuizQuestion].correct) {
        this.quizScore++
      }
    },
    nextQuizQuestion() {
      if (this.currentQuizQuestion < this.quizQuestions.length - 1) {
        this.currentQuizQuestion++
        this.selectedQuizAnswer = null
        this.quizAnswerSelected = false
      } else {
        this.quizCompleted = true
      }
    },
    resetEtiquetteQuiz() {
      this.quizStarted = false
      this.quizCompleted = false
      this.currentQuizQuestion = 0
      this.quizScore = 0
      this.selectedQuizAnswer = null
      this.quizAnswerSelected = false
    },
    getQuizResultEmoji() {
      const percentage = (this.quizScore / this.quizQuestions.length) * 100
      if (percentage >= 80) return '🏆'
      if (percentage >= 60) return '👍'
      if (percentage >= 40) return '📚'
      return '💪'
    },
    getQuizResultMessage() {
      const percentage = (this.quizScore / this.quizQuestions.length) * 100
      if (percentage >= 80) return 'Excelente! Você domina a etiqueta japonesa!'
      if (percentage >= 60) return 'Bom trabalho! Você entende bem os costumes japoneses.'
      if (percentage >= 40) return 'Continue estudando! Você está no caminho certo.'
      return 'Pratique mais! A etiqueta japonesa requer dedicação.'
    }
  }
}
