export default {
  name: 'QuizSection',
  template: `
    <div class="animate-fade-in-up">
      <!-- Header -->
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          🧠 Quiz Cultural Japonês
        </h2>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Teste seus conhecimentos sobre a cultura, história e tradições do Japão através de perguntas interativas.
        </p>
      </div>

      <!-- Quiz Selection -->
      <div v-if="!quizStarted" class="max-w-4xl mx-auto">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-xl shadow-lg p-6 text-center">
            <div class="text-4xl mb-3">🏆</div>
            <div class="text-2xl font-bold text-yellow-500">{{ userStats.totalScore }}</div>
            <div class="text-sm text-gray-600">Pontuação Total</div>
          </div>
          <div class="bg-white rounded-xl shadow-lg p-6 text-center">
            <div class="text-4xl mb-3">✅</div>
            <div class="text-2xl font-bold text-green-500">{{ userStats.correctAnswers }}</div>
            <div class="text-sm text-gray-600">Respostas Corretas</div>
          </div>
          <div class="bg-white rounded-xl shadow-lg p-6 text-center">
            <div class="text-4xl mb-3">📊</div>
            <div class="text-2xl font-bold text-blue-500">{{ userStats.averageScore }}%</div>
            <div class="text-sm text-gray-600">Média de Acertos</div>
          </div>
        </div>

        <!-- Quiz Categories -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="category in quizCategories" 
            :key="category.id"
            class="bg-white rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer"
            @click="startQuiz(category)"
          >
            <div :class="['h-32 flex items-center justify-center text-6xl', category.bgClass]">
              {{ category.emoji }}
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-800 mb-2">{{ category.name }}</h3>
              <p class="text-gray-600 text-sm mb-4">{{ category.description }}</p>
              <div class="flex justify-between items-center">
                <span class="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                  {{ category.questions.length }} perguntas
                </span>
                <span class="text-xs text-gray-500">
                  {{ category.difficulty }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quiz Interface -->
      <div v-else class="max-w-3xl mx-auto">
        <!-- Progress Bar -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-semibold text-gray-800">{{ currentCategory.name }}</h3>
            <button 
              @click="endQuiz"
              class="text-gray-500 hover:text-gray-700"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div 
              class="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-500"
              :style="{ width: (currentQuestionIndex / currentQuestions.length) * 100 + '%' }"
            ></div>
          </div>
          <div class="flex justify-between text-sm text-gray-600">
            <span>Pergunta {{ currentQuestionIndex + 1 }} de {{ currentQuestions.length }}</span>
            <span>{{ Math.round((currentQuestionIndex / currentQuestions.length) * 100) }}% completo</span>
          </div>
        </div>

        <!-- Question Card -->
        <div v-if="!showResults" class="bg-white rounded-xl shadow-lg p-8">
          <div class="text-center mb-8">
            <div class="text-6xl mb-4">{{ currentQuestion.emoji }}</div>
            <h3 class="text-2xl font-bold text-gray-800 mb-4">{{ currentQuestion.question }}</h3>
            <p v-if="currentQuestion.context" class="text-gray-600 text-sm">{{ currentQuestion.context }}</p>
          </div>

          <!-- Answer Options -->
          <div class="space-y-3">
            <button 
              v-for="(option, index) in currentQuestion.options" 
              :key="index"
              @click="selectAnswer(index)"
              :disabled="answerSelected"
              :class="[
                'w-full p-4 text-left rounded-lg border-2 transition-all duration-300',
                answerSelected 
                  ? (index === currentQuestion.correct 
                      ? 'border-green-500 bg-green-50 text-green-700' 
                      : (index === selectedAnswer 
                          ? 'border-red-500 bg-red-50 text-red-700' 
                          : 'border-gray-200 bg-gray-50 text-gray-500'))
                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer'
              ]"
            >
              <div class="flex items-center">
                <span class="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center mr-3 text-sm font-bold">
                  {{ String.fromCharCode(65 + index) }}
                </span>
                <span>{{ option }}</span>
                <span v-if="answerSelected && index === currentQuestion.correct" class="ml-auto">
                  <i class="fas fa-check text-green-500"></i>
                </span>
                <span v-if="answerSelected && index === selectedAnswer && index !== currentQuestion.correct" class="ml-auto">
                  <i class="fas fa-times text-red-500"></i>
                </span>
              </div>
            </button>
          </div>

          <!-- Explanation -->
          <div v-if="answerSelected" class="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <h4 class="font-semibold text-blue-800 mb-2">Explicação:</h4>
            <p class="text-blue-700 text-sm">{{ currentQuestion.explanation }}</p>
          </div>

          <!-- Next Button -->
          <div v-if="answerSelected" class="text-center mt-6">
            <button 
              @click="nextQuestion"
              class="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300"
            >
              {{ currentQuestionIndex < currentQuestions.length - 1 ? 'Próxima Pergunta' : 'Ver Resultados' }}
              <i class="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>

        <!-- Results -->
        <div v-else class="bg-white rounded-xl shadow-lg p-8 text-center">
          <div class="mb-6">
            <div class="text-8xl mb-4">{{ getResultEmoji() }}</div>
            <h3 class="text-3xl font-bold text-gray-800 mb-2">Quiz Concluído!</h3>
            <p class="text-gray-600">{{ getResultMessage() }}</p>
          </div>

          <!-- Score -->
          <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6 mb-6">
            <div class="text-4xl font-bold mb-2">{{ score }}/{{ currentQuestions.length }}</div>
            <div class="text-xl">{{ Math.round((score / currentQuestions.length) * 100) }}% de acertos</div>
          </div>

          <!-- Detailed Results -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div class="bg-green-50 rounded-lg p-4">
              <div class="text-2xl font-bold text-green-600">{{ score }}</div>
              <div class="text-sm text-green-700">Corretas</div>
            </div>
            <div class="bg-red-50 rounded-lg p-4">
              <div class="text-2xl font-bold text-red-600">{{ currentQuestions.length - score }}</div>
              <div class="text-sm text-red-700">Incorretas</div>
            </div>
            <div class="bg-blue-50 rounded-lg p-4">
              <div class="text-2xl font-bold text-blue-600">+{{ score * 10 }}</div>
              <div class="text-sm text-blue-700">Pontos</div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              @click="restartQuiz"
              class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300"
            >
              <i class="fas fa-redo mr-2"></i>
              Refazer Quiz
            </button>
            <button 
              @click="endQuiz"
              class="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-300"
            >
              <i class="fas fa-home mr-2"></i>
              Voltar ao Início
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      quizStarted: false,
      currentCategory: null,
      currentQuestions: [],
      currentQuestionIndex: 0,
      selectedAnswer: null,
      answerSelected: false,
      score: 0,
      showResults: false,
      userStats: JSON.parse(localStorage.getItem('quizStats') || '{"totalScore": 0, "correctAnswers": 0, "totalQuestions": 0}'),
      quizCategories: [
        {
          id: 'traditions',
          name: 'Tradições',
          description: 'Festivais, cerimônias e costumes japoneses',
          emoji: '🎌',
          bgClass: 'bg-gradient-to-br from-red-400 to-pink-500',
          difficulty: 'Intermediário',
          questions: [
            {
              question: 'Qual é o significado da tradição Hanami?',
              emoji: '🌸',
              context: 'Uma das tradições mais populares do Japão',
              options: [
                'Contemplação das flores de cerejeira',
                'Festival de fogos de artifício',
                'Cerimônia do chá',
                'Dança tradicional'
              ],
              correct: 0,
              explanation: 'Hanami (花見) significa literalmente "ver flores" e é a tradição de contemplar as flores de cerejeira durante a primavera.'
            },
            {
              question: 'Em que período do ano acontece o Obon?',
              emoji: '👻',
              context: 'Festival para honrar os ancestrais',
              options: [
                'Primavera',
                'Verão',
                'Outono',
                'Inverno'
              ],
              correct: 1,
              explanation: 'O Obon acontece no verão (julho ou agosto) e é quando se acredita que os espíritos dos ancestrais retornam para visitar suas famílias.'
            },
            {
              question: 'O que significa "Itadakimasu"?',
              emoji: '🍽️',
              context: 'Expressão dita antes das refeições',
              options: [
                'Bom apetite',
                'Obrigado pela comida',
                'A comida está deliciosa',
                'Vamos comer juntos'
              ],
              correct: 1,
              explanation: 'Itadakimasu expressa gratidão por todos os seres vivos que deram suas vidas para a refeição e pelo trabalho de quem a preparou.'
            }
          ]
        },
        {
          id: 'language',
          name: 'Idioma',
          description: 'Palavras, expressões e escrita japonesa',
          emoji: '🈳',
          bgClass: 'bg-gradient-to-br from-blue-400 to-indigo-500',
          difficulty: 'Básico',
          questions: [
            {
              question: 'Quantos sistemas de escrita tem o japonês?',
              emoji: '✍️',
              context: 'Sistemas de escrita da língua japonesa',
              options: [
                '2 sistemas',
                '3 sistemas',
                '4 sistemas',
                '5 sistemas'
              ],
              correct: 1,
              explanation: 'O japonês usa 3 sistemas: Hiragana (para palavras japonesas), Katakana (para palavras estrangeiras) e Kanji (caracteres chineses).'
            },
            {
              question: 'O que significa "Kawaii"?',
              emoji: '😊',
              context: 'Palavra muito popular na cultura japonesa',
              options: [
                'Delicioso',
                'Bonito/Fofo',
                'Rápido',
                'Caro'
              ],
              correct: 1,
              explanation: 'Kawaii (可愛い) significa "fofo", "bonito" ou "adorável" e é central na cultura pop japonesa.'
            },
            {
              question: 'Como se diz "obrigado" formalmente em japonês?',
              emoji: '🙏',
              context: 'Expressão de gratidão formal',
              options: [
                'Arigatou',
                'Arigatou gozaimasu',
                'Sumimasen',
                'Domo'
              ],
              correct: 1,
              explanation: 'Arigatou gozaimasu é a forma polida e formal de agradecer, adequada para situações formais e com pessoas mais velhas.'
            }
          ]
        },
        {
          id: 'culture',
          name: 'Cultura Pop',
          description: 'Anime, manga, música e entretenimento',
          emoji: '🎌',
          bgClass: 'bg-gradient-to-br from-purple-400 to-pink-500',
          difficulty: 'Fácil',
          questions: [
            {
              question: 'Qual é a diferença entre Anime e Manga?',
              emoji: '📺',
              context: 'Duas formas populares de entretenimento japonês',
              options: [
                'Não há diferença',
                'Anime é animado, Manga é quadrinho',
                'Anime é para crianças, Manga para adultos',
                'Anime é japonês, Manga é coreano'
              ],
              correct: 1,
              explanation: 'Anime refere-se a animações japonesas, enquanto Manga são os quadrinhos japoneses, muitas vezes adaptados para anime.'
            },
            {
              question: 'O que é um "Otaku"?',
              emoji: '🤓',
              context: 'Termo relacionado à cultura pop japonesa',
              options: [
                'Pessoa que gosta de sushi',
                'Fã obsessivo de anime/manga',
                'Artista marcial',
                'Estudante de japonês'
              ],
              correct: 1,
              explanation: 'Otaku originalmente tinha conotação negativa no Japão, referindo-se a pessoas obsessivas, mas no Ocidente é usado para fãs de anime/manga.'
            },
            {
              question: 'Qual gênero musical se originou no Japão?',
              emoji: '🎵',
              context: 'Gênero musical japonês popular mundialmente',
              options: [
                'K-Pop',
                'J-Pop',
                'C-Pop',
                'V-Pop'
              ],
              correct: 1,
              explanation: 'J-Pop (Japanese Pop) é o gênero de música pop japonesa que se desenvolveu no Japão e influenciou a música asiática.'
            }
          ]
        },
        {
          id: 'history',
          name: 'História',
          description: 'Períodos históricos e eventos importantes',
          emoji: '🏯',
          bgClass: 'bg-gradient-to-br from-yellow-400 to-orange-500',
          difficulty: 'Avançado',
          questions: [
            {
              question: 'Qual período é conhecido como a era dos samurais?',
              emoji: '⚔️',
              context: 'Era histórica do Japão feudal',
              options: [
                'Período Heian',
                'Período Kamakura',
                'Período Edo',
                'Todos os anteriores'
              ],
              correct: 3,
              explanation: 'Os samurais foram proeminentes desde o período Heian (794-1185) até o final do período Edo (1603-1868), abrangendo várias eras.'
            },
            {
              question: 'O que foi o Sakoku?',
              emoji: '🚪',
              context: 'Política implementada durante o período Edo',
              options: [
                'Festival de primavera',
                'Política de isolamento',
                'Código dos samurais',
                'Cerimônia religiosa'
              ],
              correct: 1,
              explanation: 'Sakoku foi a política de isolamento nacional do Japão (1633-1853) que restringia severamente o comércio e contato com o exterior.'
            },
            {
              question: 'Quem foi Oda Nobunaga?',
              emoji: '👑',
              context: 'Figura histórica importante do século XVI',
              options: [
                'Imperador do Japão',
                'Daimyo unificador',
                'Monge budista',
                'Poeta famoso'
              ],
              correct: 1,
              explanation: 'Oda Nobunaga foi um poderoso daimyo que iniciou a unificação do Japão no século XVI, conhecido por suas táticas militares inovadoras.'
            }
          ]
        }
      ]
    }
  },
  computed: {
    currentQuestion() {
      return this.currentQuestions[this.currentQuestionIndex]
    },
    averageScore() {
      return this.userStats.totalQuestions > 0 
        ? Math.round((this.userStats.correctAnswers / this.userStats.totalQuestions) * 100)
        : 0
    }
  },
  methods: {
    startQuiz(category) {
      this.currentCategory = category
      this.currentQuestions = [...category.questions].sort(() => Math.random() - 0.5) // Embaralhar
      this.currentQuestionIndex = 0
      this.score = 0
      this.quizStarted = true
      this.showResults = false
      this.resetQuestion()
    },
    selectAnswer(index) {
      if (this.answerSelected) return
      
      this.selectedAnswer = index
      this.answerSelected = true
      
      if (index === this.currentQuestion.correct) {
        this.score++
      }
    },
    nextQuestion() {
      if (this.currentQuestionIndex < this.currentQuestions.length - 1) {
        this.currentQuestionIndex++
        this.resetQuestion()
      } else {
        this.showResults = true
        this.updateStats()
      }
    },
    resetQuestion() {
      this.selectedAnswer = null
      this.answerSelected = false
    },
    restartQuiz() {
      this.currentQuestionIndex = 0
      this.score = 0
      this.showResults = false
      this.currentQuestions = [...this.currentCategory.questions].sort(() => Math.random() - 0.5)
      this.resetQuestion()
    },
    endQuiz() {
      this.quizStarted = false
      this.currentCategory = null
      this.currentQuestions = []
      this.showResults = false
    },
    updateStats() {
      this.userStats.totalScore += this.score * 10
      this.userStats.correctAnswers += this.score
      this.userStats.totalQuestions += this.currentQuestions.length
      localStorage.setItem('quizStats', JSON.stringify(this.userStats))
    },
    getResultEmoji() {
      const percentage = (this.score / this.currentQuestions.length) * 100
      if (percentage >= 90) return '🏆'
      if (percentage >= 70) return '🎉'
      if (percentage >= 50) return '👍'
      return '📚'
    },
    getResultMessage() {
      const percentage = (this.score / this.currentQuestions.length) * 100
      if (percentage >= 90) return 'Excelente! Você é um expert em cultura japonesa!'
      if (percentage >= 70) return 'Muito bem! Você tem um bom conhecimento sobre o Japão!'
      if (percentage >= 50) return 'Bom trabalho! Continue estudando para melhorar!'
      return 'Continue praticando! Há muito mais para aprender sobre o Japão!'
    }
  },
  mounted() {
    // Calcular média de acertos
    this.userStats.averageScore = this.averageScore
  }
}
