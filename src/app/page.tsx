"use client";

import { useState } from "react";
import { Heart, Brain, Moon, Sun, Activity, Smile, MessageCircle, BookOpen, TrendingUp, ClipboardList, Lock, Check, Crown, Sparkles, Star, Quote, Smartphone, Shield, X, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";

type Mood = "muito-mal" | "mal" | "neutro" | "bem" | "muito-bem";
type Exercise = {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: "respiracao" | "meditacao" | "movimento" | "escrita";
};

type QuizQuestion = {
  id: number;
  question: string;
  options: { value: number; label: string }[];
};

type QuizType = "ansiedade" | "depressao";

type Testimonial = {
  id: number;
  name: string;
  text: string;
  rating: number;
  improvement: string;
};

const exercises: Exercise[] = [
  {
    id: "1",
    title: "Respiração 4-7-8",
    description: "Inspire por 4 segundos, segure por 7, expire por 8. Repita 4 vezes.",
    duration: "5 min",
    category: "respiracao"
  },
  {
    id: "2",
    title: "Meditação Guiada",
    description: "Foque na sua respiração e observe seus pensamentos sem julgamento.",
    duration: "10 min",
    category: "meditacao"
  },
  {
    id: "3",
    title: "Caminhada Consciente",
    description: "Caminhe devagar prestando atenção em cada passo e sensação.",
    duration: "15 min",
    category: "movimento"
  },
  {
    id: "4",
    title: "Diário de Gratidão",
    description: "Escreva 3 coisas pelas quais você é grato hoje.",
    duration: "5 min",
    category: "escrita"
  },
  {
    id: "5",
    title: "Relaxamento Muscular",
    description: "Tensione e relaxe cada grupo muscular do corpo progressivamente.",
    duration: "12 min",
    category: "movimento"
  },
  {
    id: "6",
    title: "Pensamentos Positivos",
    description: "Identifique um pensamento negativo e reformule-o de forma positiva.",
    duration: "8 min",
    category: "escrita"
  }
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Silva",
    text: "Depois de 3 meses usando o MenteSerena, minha ansiedade melhorou muito! Os exercícios de respiração me ajudam todos os dias.",
    rating: 5,
    improvement: "Redução de 70% nos sintomas de ansiedade"
  },
  {
    id: 2,
    name: "João Santos",
    text: "O acompanhamento premium foi essencial. Consegui identificar padrões e trabalhar melhor meus gatilhos. Minha qualidade de vida mudou completamente!",
    rating: 5,
    improvement: "Melhora significativa após 2 meses"
  },
  {
    id: 3,
    name: "Ana Costa",
    text: "Estava cética no início, mas o app realmente funciona. A ansiedade que me paralisava diminuiu drasticamente. Hoje consigo viver com mais leveza.",
    rating: 5,
    improvement: "Ansiedade reduzida em 80%"
  },
  {
    id: 4,
    name: "Carlos Oliveira",
    text: "O quiz me ajudou a entender melhor o que estava sentindo. Com o plano personalizado, vi resultados em poucas semanas. Recomendo muito!",
    rating: 5,
    improvement: "Resultados visíveis em 3 semanas"
  },
  {
    id: 5,
    name: "Beatriz Lima",
    text: "Finalmente encontrei um app que realmente me entende. Após o acompanhamento, minha ansiedade melhorou muito e voltei a dormir bem!",
    rating: 5,
    improvement: "Sono restaurado e ansiedade controlada"
  },
  {
    id: 6,
    name: "Pedro Almeida",
    text: "Os exercícios são práticos e eficazes. Em 2 meses, minha ansiedade diminuiu consideravelmente. Hoje me sinto muito mais equilibrado.",
    rating: 5,
    improvement: "Equilíbrio emocional recuperado"
  }
];

const ansiedadeQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Com que frequência você se sente nervoso ou ansioso?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 2,
    question: "Você tem dificuldade em controlar suas preocupações?",
    options: [
      { value: 0, label: "Nenhuma dificuldade" },
      { value: 1, label: "Pouca dificuldade" },
      { value: 2, label: "Alguma dificuldade" },
      { value: 3, label: "Muita dificuldade" },
      { value: 4, label: "Extrema dificuldade" }
    ]
  },
  {
    id: 3,
    question: "Você se preocupa excessivamente com várias coisas?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 4,
    question: "Você tem dificuldade para relaxar?",
    options: [
      { value: 0, label: "Nenhuma" },
      { value: 1, label: "Pouca" },
      { value: 2, label: "Moderada" },
      { value: 3, label: "Muita" },
      { value: 4, label: "Extrema" }
    ]
  },
  {
    id: 5,
    question: "Você se sente tão inquieto que é difícil ficar parado?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 6,
    question: "Você fica facilmente irritado ou chateado?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 7,
    question: "Você sente medo de que algo ruim possa acontecer?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  }
];

const depressaoQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Você tem pouco interesse ou prazer em fazer as coisas?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 2,
    question: "Você se sente para baixo, deprimido ou sem esperança?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 3,
    question: "Você tem problemas para dormir ou dorme demais?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 4,
    question: "Você se sente cansado ou com pouca energia?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 5,
    question: "Você tem pouco apetite ou come demais?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 6,
    question: "Você se sente mal consigo mesmo ou acha que é um fracasso?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  },
  {
    id: 7,
    question: "Você tem dificuldade para se concentrar nas coisas?",
    options: [
      { value: 0, label: "Nunca" },
      { value: 1, label: "Raramente" },
      { value: 2, label: "Às vezes" },
      { value: 3, label: "Frequentemente" },
      { value: 4, label: "Sempre" }
    ]
  }
];

const moodEmojis = {
  "muito-mal": { emoji: "😢", color: "from-red-500 to-red-600", label: "Muito Mal" },
  "mal": { emoji: "😟", color: "from-orange-500 to-orange-600", label: "Mal" },
  "neutro": { emoji: "😐", color: "from-yellow-500 to-yellow-600", label: "Neutro" },
  "bem": { emoji: "🙂", color: "from-green-500 to-green-600", label: "Bem" },
  "muito-bem": { emoji: "😊", color: "from-emerald-500 to-emerald-600", label: "Muito Bem" }
};

const PIX_CODE = "00020126580014BR.GOV.BCB.PIX01369731b135-d168-48b2-ae4f-3356a91e6df9520400005303986540529.905802BR5923Jhon Victor Araujo Mota6009SAO PAULO62140510p5oouBA8LS6304C874";

export default function Home() {
  const [currentMood, setCurrentMood] = useState<Mood | null>(null);
  const [anxietyLevel, setAnxietyLevel] = useState([5]);
  const [journalEntry, setJournalEntry] = useState("");
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [moodHistory, setMoodHistory] = useState<{ mood: Mood; date: string }[]>([]);
  
  // Quiz states
  const [activeQuiz, setActiveQuiz] = useState<QuizType | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isPremium, setIsPremium] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Payment states
  const [processingPayment, setProcessingPayment] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  const handleMoodSelect = (mood: Mood) => {
    if (!isPremium) {
      handleUpgradeToPremium();
      return;
    }
    setCurrentMood(mood);
    setMoodHistory([...moodHistory, { mood, date: new Date().toLocaleDateString() }]);
  };

  const handleCompleteExercise = (exerciseId: string) => {
    if (!isPremium) {
      handleUpgradeToPremium();
      return;
    }
    if (!completedExercises.includes(exerciseId)) {
      setCompletedExercises([...completedExercises, exerciseId]);
    }
  };

  const handleQuizAnswer = (questionId: number, value: number) => {
    setQuizAnswers({ ...quizAnswers, [questionId]: value });
  };

  const calculateQuizScore = () => {
    const total = Object.values(quizAnswers).reduce((sum, val) => sum + val, 0);
    setQuizScore(total);
    setQuizCompleted(true);
  };

  const getQuizResult = (score: number, type: QuizType) => {
    const maxScore = type === "ansiedade" ? 28 : 28;
    const percentage = (score / maxScore) * 100;

    if (percentage < 25) {
      return {
        level: "Mínimo",
        color: "from-green-500 to-emerald-500",
        message: "Seus sintomas são mínimos. Continue cuidando da sua saúde mental!",
        emoji: "😊"
      };
    } else if (percentage < 50) {
      return {
        level: "Leve",
        color: "from-yellow-500 to-orange-500",
        message: "Você apresenta sintomas leves. Considere praticar os exercícios disponíveis no app.",
        emoji: "😐"
      };
    } else if (percentage < 75) {
      return {
        level: "Moderado",
        color: "from-orange-500 to-red-500",
        message: "Seus sintomas são moderados. Recomendamos buscar apoio profissional.",
        emoji: "😟"
      };
    } else {
      return {
        level: "Severo",
        color: "from-red-500 to-red-700",
        message: "Seus sintomas são severos. É importante buscar ajuda profissional o quanto antes.",
        emoji: "😢"
      };
    }
  };

  const startQuiz = (type: QuizType) => {
    setActiveQuiz(type);
    setQuizAnswers({});
    setQuizCompleted(false);
    setQuizScore(0);
  };

  const handleUpgradeToPremium = () => {
    setShowPaymentModal(true);
  };

  const handleCopyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(PIX_CODE);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 3000);
    } catch (err) {
      alert("Erro ao copiar código PIX. Por favor, copie manualmente.");
    }
  };

  const handlePayment = async () => {
    setProcessingPayment(true);
    
    // Simulação de processamento de pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsPremium(true);
    setShowPaymentModal(false);
    setProcessingPayment(false);
    
    alert("🎉 Pagamento processado com sucesso! Bem-vindo ao Premium!");
  };

  const progressPercentage = (completedExercises.length / exercises.length) * 100;
  const currentQuestions = activeQuiz === "ansiedade" ? ansiedadeQuestions : depressaoQuestions;
  const allQuestionsAnswered = currentQuestions.every(q => quizAnswers[q.id] !== undefined);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  MenteSerena
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Seu espaço de bem-estar</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isPremium && (
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white gap-1">
                  <Crown className="w-3 h-3" />
                  Premium
                </Badge>
              )}
              <Button variant="outline" size="sm" className="gap-2">
                <Activity className="w-4 h-4" />
                <span className="hidden sm:inline">Progresso</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-8 max-w-6xl">
        {/* Oferta Premium Destaque */}
        {!isPremium && (
          <Card className="mb-6 sm:mb-8 border-4 border-yellow-500 shadow-2xl bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 dark:from-yellow-900/30 dark:via-orange-900/30 dark:to-red-900/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-red-600 to-red-700 text-white px-4 py-2 text-sm font-bold rounded-bl-2xl shadow-lg animate-pulse">
              🔥 OFERTA LIMITADA
            </div>
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                <Crown className="w-8 h-8 text-yellow-600" />
                <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  Promoção Especial Premium
                </span>
              </CardTitle>
              <CardDescription className="text-base sm:text-lg">
                Aproveite agora e transforme sua vida!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center gap-4 sm:gap-8 flex-wrap">
                <div className="text-center">
                  <div className="text-gray-400 line-through text-xl sm:text-2xl">R$ 49,90</div>
                  <div className="text-xs text-gray-500">Preço normal</div>
                </div>
                <div className="text-5xl sm:text-6xl font-black text-yellow-600">→</div>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    R$ 29,90
                  </div>
                  <div className="text-sm font-bold text-green-600">40% DE DESCONTO</div>
                </div>
              </div>
              
              <div className="grid gap-3 sm:grid-cols-2 mt-6">
                <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 p-3 rounded-lg">
                  <Sparkles className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-sm font-medium">Exercícios completos de bem-estar</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 p-3 rounded-lg">
                  <Sparkles className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-sm font-medium">Diário de emoções ilimitado</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 p-3 rounded-lg">
                  <Sparkles className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-sm font-medium">Acompanhamento de progresso</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 p-3 rounded-lg">
                  <Sparkles className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-sm font-medium">Relatórios detalhados em PDF</span>
                </div>
              </div>

              <Button
                onClick={handleUpgradeToPremium}
                className="w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 text-white font-bold text-lg py-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Crown className="w-6 h-6 mr-2" />
                GARANTIR OFERTA AGORA - R$ 29,90
              </Button>
              
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                ⏰ Oferta válida por tempo limitado • 🔒 Pagamento seguro • ✅ Cancele quando quiser
              </p>
            </CardContent>
          </Card>
        )}

        {/* Depoimentos */}
        <Card className="mb-6 sm:mb-8 border-2 shadow-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              O que nossos usuários dizem
            </CardTitle>
            <CardDescription>Histórias reais de transformação e superação</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="border-2 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 hover:shadow-lg transition-all duration-300">
                  <CardContent className="pt-6 space-y-3">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-purple-300" />
                    <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                      "{testimonial.text}"
                    </p>
                    <div className="pt-3 border-t border-purple-200 dark:border-purple-700">
                      <p className="font-semibold text-purple-700 dark:text-purple-300">{testimonial.name}</p>
                      <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">
                        ✓ {testimonial.improvement}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-6 p-6 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl border-2 border-green-500 text-center">
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-2">
                Mais de 10.000 vidas transformadas!
              </h3>
              <p className="text-green-700 dark:text-green-300">
                Junte-se a milhares de pessoas que melhoraram sua saúde mental com o MenteSerena
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs defaultValue="quiz" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 h-auto p-1 bg-white dark:bg-gray-800 shadow-lg">
            <TabsTrigger value="quiz" className="gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <ClipboardList className="w-4 h-4" />
              <span className="hidden sm:inline">Quiz</span>
            </TabsTrigger>
            <TabsTrigger value="exercicios" className="gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <Brain className="w-4 h-4" />
              <span className="hidden sm:inline">Exercícios</span>
              {!isPremium && <Lock className="w-3 h-3 ml-1" />}
            </TabsTrigger>
            <TabsTrigger value="diario" className="gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Diário</span>
              {!isPremium && <Lock className="w-3 h-3 ml-1" />}
            </TabsTrigger>
            <TabsTrigger value="progresso" className="gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Progresso</span>
              {!isPremium && <Lock className="w-3 h-3 ml-1" />}
            </TabsTrigger>
          </TabsList>

          {/* Quiz Tab */}
          <TabsContent value="quiz" className="space-y-4">
            {!activeQuiz && !quizCompleted && (
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Quiz Ansiedade - Gratuito */}
                <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Brain className="w-5 h-5 text-blue-500" />
                        Quiz de Ansiedade
                      </CardTitle>
                      <Badge className="bg-green-500 text-white">Grátis</Badge>
                    </div>
                    <CardDescription>
                      Avalie seus níveis de ansiedade com 7 perguntas baseadas em critérios clínicos
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Resultado imediato
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Análise básica
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Recomendações gerais
                      </li>
                    </ul>
                    <Button 
                      onClick={() => startQuiz("ansiedade")}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                    >
                      Iniciar Quiz de Ansiedade
                    </Button>
                  </CardContent>
                </Card>

                {/* Quiz Depressão - Gratuito */}
                <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Heart className="w-5 h-5 text-purple-500" />
                        Quiz de Depressão
                      </CardTitle>
                      <Badge className="bg-green-500 text-white">Grátis</Badge>
                    </div>
                    <CardDescription>
                      Avalie seus níveis de depressão com 7 perguntas baseadas em critérios clínicos
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Resultado imediato
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Análise básica
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Recomendações gerais
                      </li>
                    </ul>
                    <Button 
                      onClick={() => startQuiz("depressao")}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      Iniciar Quiz de Depressão
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Quiz Ativo */}
            {activeQuiz && !quizCompleted && (
              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {activeQuiz === "ansiedade" ? (
                      <>
                        <Brain className="w-5 h-5 text-blue-500" />
                        Quiz de Ansiedade
                      </>
                    ) : (
                      <>
                        <Heart className="w-5 h-5 text-purple-500" />
                        Quiz de Depressão
                      </>
                    )}
                  </CardTitle>
                  <CardDescription>
                    Responda com honestidade. Não há respostas certas ou erradas.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Progress value={(Object.keys(quizAnswers).length / currentQuestions.length) * 100} className="h-2" />
                  
                  {currentQuestions.map((question) => (
                    <div key={question.id} className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <Label className="text-base font-semibold">
                        {question.id}. {question.question}
                      </Label>
                      <RadioGroup
                        value={quizAnswers[question.id]?.toString()}
                        onValueChange={(value) => handleQuizAnswer(question.id, parseInt(value))}
                      >
                        {question.options.map((option) => (
                          <div key={option.value} className="flex items-center space-x-2">
                            <RadioGroupItem value={option.value.toString()} id={`q${question.id}-${option.value}`} />
                            <Label htmlFor={`q${question.id}-${option.value}`} className="cursor-pointer">
                              {option.label}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  ))}

                  <div className="flex gap-2">
                    <Button
                      onClick={calculateQuizScore}
                      disabled={!allQuestionsAnswered}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      Ver Resultado
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setActiveQuiz(null)}
                    >
                      Cancelar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Resultado do Quiz */}
            {quizCompleted && activeQuiz && (
              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Resultado do Quiz
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {(() => {
                    const result = getQuizResult(quizScore, activeQuiz);
                    return (
                      <>
                        <div className={`p-6 rounded-xl bg-gradient-to-r ${result.color} text-white text-center`}>
                          <div className="text-6xl mb-4">{result.emoji}</div>
                          <h3 className="text-2xl font-bold mb-2">Nível: {result.level}</h3>
                          <p className="text-lg">Pontuação: {quizScore}/28</p>
                        </div>

                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                          <p className="text-gray-700 dark:text-gray-300">{result.message}</p>
                        </div>

                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <h4 className="font-semibold mb-2">Recomendações:</h4>
                          <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                            <li>• Pratique os exercícios de respiração diariamente</li>
                            <li>• Mantenha um diário de emoções</li>
                            <li>• Busque apoio profissional se necessário</li>
                            <li>• Mantenha uma rotina de sono regular</li>
                          </ul>
                        </div>

                        {!isPremium && (
                          <div className="p-4 bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-lg border-2 border-yellow-500">
                            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                              <Crown className="w-5 h-5 text-yellow-600" />
                              Desbloqueie recursos Premium
                            </h4>
                            <ul className="space-y-2 text-sm mb-4">
                              <li>✓ Exercícios personalizados para seu perfil</li>
                              <li>✓ Diário de emoções ilimitado</li>
                              <li>✓ Acompanhamento detalhado de progresso</li>
                              <li>✓ Relatórios PDF completos</li>
                            </ul>
                            <Button
                              onClick={handleUpgradeToPremium}
                              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 gap-2"
                            >
                              <Crown className="w-4 h-4" />
                              Assinar Premium - R$ 29,90
                            </Button>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button
                            onClick={() => {
                              setActiveQuiz(null);
                              setQuizCompleted(false);
                            }}
                            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                          >
                            Fazer Outro Quiz
                          </Button>
                        </div>
                      </>
                    );
                  })()}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Exercícios Tab - Premium */}
          <TabsContent value="exercicios" className="space-y-4">
            {!isPremium ? (
              <Card className="border-4 border-yellow-500 shadow-2xl bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 dark:from-yellow-900/30 dark:via-orange-900/30 dark:to-red-900/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Lock className="w-6 h-6 text-yellow-600" />
                    Conteúdo Premium
                  </CardTitle>
                  <CardDescription className="text-base">
                    Desbloqueie exercícios personalizados para melhorar sua saúde mental
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {exercises.slice(0, 4).map((exercise) => (
                      <Card key={exercise.id} className="border-2 relative overflow-hidden opacity-60">
                        <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-10">
                          <Lock className="w-12 h-12 text-white" />
                        </div>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                            {exercise.category === "respiracao" && <Moon className="w-5 h-5 text-blue-500" />}
                            {exercise.category === "meditacao" && <Brain className="w-5 h-5 text-purple-500" />}
                            {exercise.category === "movimento" && <Activity className="w-5 h-5 text-green-500" />}
                            {exercise.category === "escrita" && <BookOpen className="w-5 h-5 text-pink-500" />}
                            {exercise.title}
                          </CardTitle>
                          <CardDescription>{exercise.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{exercise.duration}</span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-yellow-500">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Crown className="w-6 h-6 text-yellow-600" />
                      O que você ganha com Premium:
                    </h3>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>6 exercícios completos de bem-estar</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Técnicas de respiração, meditação e movimento</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Acompanhamento personalizado de progresso</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Diário de emoções ilimitado</span>
                      </li>
                    </ul>
                    <Button
                      onClick={handleUpgradeToPremium}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 gap-2 text-lg py-6"
                    >
                      <Crown className="w-5 h-5" />
                      Desbloquear por R$ 29,90/mês
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card className="border-2 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-purple-500" />
                      Nível de Ansiedade Atual
                    </CardTitle>
                    <CardDescription>Ajuste o controle para indicar como você está se sentindo</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Calmo</span>
                        <span className="font-bold text-lg">{anxietyLevel[0]}/10</span>
                        <span>Muito Ansioso</span>
                      </div>
                      <Slider
                        value={anxietyLevel}
                        onValueChange={setAnxietyLevel}
                        max={10}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    {anxietyLevel[0] >= 7 && (
                      <div className="p-4 bg-orange-100 dark:bg-orange-900/30 rounded-lg border-l-4 border-orange-500">
                        <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                          Seu nível de ansiedade está elevado. Experimente um exercício de respiração agora.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-2">
                  {exercises.map((exercise) => {
                    const isCompleted = completedExercises.includes(exercise.id);
                    return (
                      <Card key={exercise.id} className={`border-2 transition-all duration-300 hover:shadow-xl ${isCompleted ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : ''}`}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-lg flex items-center gap-2">
                                {exercise.category === "respiracao" && <Moon className="w-5 h-5 text-blue-500" />}
                                {exercise.category === "meditacao" && <Brain className="w-5 h-5 text-purple-500" />}
                                {exercise.category === "movimento" && <Activity className="w-5 h-5 text-green-500" />}
                                {exercise.category === "escrita" && <BookOpen className="w-5 h-5 text-pink-500" />}
                                {exercise.title}
                              </CardTitle>
                              <CardDescription className="mt-2">{exercise.description}</CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">{exercise.duration}</span>
                            <Button
                              onClick={() => handleCompleteExercise(exercise.id)}
                              disabled={isCompleted}
                              size="sm"
                              className={isCompleted ? "bg-green-500 hover:bg-green-600" : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"}
                            >
                              {isCompleted ? "✓ Concluído" : "Iniciar"}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </>
            )}
          </TabsContent>

          {/* Diário Tab - Premium */}
          <TabsContent value="diario">
            {!isPremium ? (
              <Card className="border-4 border-yellow-500 shadow-2xl bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 dark:from-yellow-900/30 dark:via-orange-900/30 dark:to-red-900/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Lock className="w-6 h-6 text-yellow-600" />
                    Diário de Emoções Premium
                  </CardTitle>
                  <CardDescription className="text-base">
                    Escreva sobre seus sentimentos e acompanhe sua jornada emocional
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
                      <Lock className="w-16 h-16 text-white" />
                    </div>
                    <Textarea
                      placeholder="Escreva livremente sobre seus pensamentos e sentimentos..."
                      className="min-h-[200px] resize-none opacity-60"
                      disabled
                    />
                  </div>

                  <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-yellow-500">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Crown className="w-6 h-6 text-yellow-600" />
                      Benefícios do Diário Premium:
                    </h3>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Espaço ilimitado para suas reflexões</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Histórico completo de entradas</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Análise de padrões emocionais</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Exportação em PDF</span>
                      </li>
                    </ul>
                    <Button
                      onClick={handleUpgradeToPremium}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 gap-2 text-lg py-6"
                    >
                      <Crown className="w-5 h-5" />
                      Desbloquear por R$ 29,90/mês
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-purple-500" />
                    Diário de Emoções
                  </CardTitle>
                  <CardDescription>
                    Escrever sobre seus sentimentos pode ajudar a processá-los e encontrar clareza
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="journal">Como foi seu dia? O que você está sentindo?</Label>
                    <Textarea
                      id="journal"
                      placeholder="Escreva livremente sobre seus pensamentos e sentimentos... Não há julgamento aqui, apenas você e suas emoções."
                      value={journalEntry}
                      onChange={(e) => setJournalEntry(e.target.value)}
                      className="min-h-[200px] resize-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => {
                        if (journalEntry.trim()) {
                          alert("Entrada salva! Continue escrevendo sempre que sentir necessidade.");
                          setJournalEntry("");
                        }
                      }}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      Salvar Entrada
                    </Button>
                    <Button variant="outline" onClick={() => setJournalEntry("")}>
                      Limpar
                    </Button>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      💡 <strong>Dica:</strong> Tente escrever por pelo menos 5 minutos. A escrita expressiva pode reduzir sintomas de ansiedade e depressão.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Progresso Tab - Premium */}
          <TabsContent value="progresso" className="space-y-4">
            {!isPremium ? (
              <Card className="border-4 border-yellow-500 shadow-2xl bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 dark:from-yellow-900/30 dark:via-orange-900/30 dark:to-red-900/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Lock className="w-6 h-6 text-yellow-600" />
                    Acompanhamento Premium
                  </CardTitle>
                  <CardDescription className="text-base">
                    Visualize seu progresso e conquistas ao longo da jornada
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-3 opacity-60">
                    <Card className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40 border-purple-300 relative">
                      <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-10">
                        <Lock className="w-8 h-8 text-white" />
                      </div>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-700 dark:text-purple-300">0</div>
                          <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">Exercícios Hoje</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-pink-100 to-pink-200 dark:from-pink-900/40 dark:to-pink-800/40 border-pink-300 relative">
                      <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-10">
                        <Lock className="w-8 h-8 text-white" />
                      </div>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-pink-700 dark:text-pink-300">0</div>
                          <div className="text-sm text-pink-600 dark:text-pink-400 mt-1">Check-ins</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 border-blue-300 relative">
                      <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-10">
                        <Lock className="w-8 h-8 text-white" />
                      </div>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-700 dark:text-blue-300">0</div>
                          <div className="text-sm text-blue-600 dark:text-blue-400 mt-1">Entradas no Diário</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-yellow-500">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Crown className="w-6 h-6 text-yellow-600" />
                      Recursos de Acompanhamento Premium:
                    </h3>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Estatísticas detalhadas de progresso</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Gráficos de evolução emocional</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Histórico completo de atividades</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>Relatórios semanais em PDF</span>
                      </li>
                    </ul>
                    <Button
                      onClick={handleUpgradeToPremium}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 gap-2 text-lg py-6"
                    >
                      <Crown className="w-5 h-5" />
                      Desbloquear por R$ 29,90/mês
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card className="border-2 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-500" />
                      Seu Progresso Hoje
                    </CardTitle>
                    <CardDescription>Continue assim! Cada pequeno passo conta.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Exercícios Concluídos</span>
                        <span className="font-bold">{completedExercises.length}/{exercises.length}</span>
                      </div>
                      <Progress value={progressPercentage} className="h-3" />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <Card className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40 border-purple-300">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-purple-700 dark:text-purple-300">
                              {completedExercises.length}
                            </div>
                            <div className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                              Exercícios Hoje
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gradient-to-br from-pink-100 to-pink-200 dark:from-pink-900/40 dark:to-pink-800/40 border-pink-300">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-pink-700 dark:text-pink-300">
                              {moodHistory.length}
                            </div>
                            <div className="text-sm text-pink-600 dark:text-pink-400 mt-1">
                              Check-ins
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40 border-blue-300">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-blue-700 dark:text-blue-300">
                              {journalEntry.length > 0 ? "1" : "0"}
                            </div>
                            <div className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                              Entradas no Diário
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {progressPercentage === 100 && (
                      <div className="p-6 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl border-2 border-green-500 text-center">
                        <div className="text-4xl mb-2">🎉</div>
                        <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-2">
                          Parabéns!
                        </h3>
                        <p className="text-green-700 dark:text-green-300">
                          Você completou todos os exercícios hoje! Isso é um grande passo na sua jornada de bem-estar.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="border-2 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardHeader>
                    <CardTitle>Recursos de Apoio</CardTitle>
                    <CardDescription>Lembre-se: você não está sozinho</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-purple-500">
                      <h4 className="font-semibold mb-1">CVV - Centro de Valorização da Vida</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Ligue 188 (24h, gratuito)</p>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-pink-500">
                      <h4 className="font-semibold mb-1">CAPS - Centro de Atenção Psicossocial</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Atendimento gratuito pelo SUS</p>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-semibold mb-1">Emergência</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">SAMU 192 | Bombeiros 193</p>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Mensagem Motivacional */}
        <Card className="mt-8 border-2 shadow-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <Sun className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold">Você é mais forte do que pensa</h3>
              <p className="text-sm sm:text-base text-purple-100">
                Cada dia é uma nova oportunidade. Seja gentil consigo mesmo e celebre cada pequena vitória. 💜
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Modal de Pagamento */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full border-2 shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2"
                onClick={() => setShowPaymentModal(false)}
              >
                <X className="w-4 h-4" />
              </Button>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Crown className="w-6 h-6 text-yellow-500" />
                Assinar Premium
              </CardTitle>
              <CardDescription>
                Pagamento via PIX - Instantâneo e seguro
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Resumo do Plano */}
              <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border-2 border-yellow-500 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-xs font-bold animate-pulse">
                  40% OFF
                </div>
                <div className="text-center mb-4">
                  <div className="text-gray-400 line-through text-lg mb-1">R$ 49,90</div>
                  <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    R$ 29,90
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">por mês</div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Exercícios completos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Diário ilimitado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Progresso detalhado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Relatórios PDF</span>
                  </div>
                </div>
              </div>

              {/* Pagamento PIX */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-2 border-purple-500">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-purple-500">
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">Pagamento via PIX</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Copie o código abaixo e cole no seu app de pagamento
                    </p>
                  </div>
                </div>

                {/* Código PIX */}
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border-2 border-gray-300 dark:border-gray-600">
                  <Label className="text-sm font-semibold mb-2 block">Código PIX Copia e Cola:</Label>
                  <div className="flex gap-2">
                    <div className="flex-1 p-3 bg-white dark:bg-gray-900 rounded border border-gray-300 dark:border-gray-600 font-mono text-xs break-all">
                      {PIX_CODE}
                    </div>
                    <Button
                      onClick={handleCopyPixCode}
                      className={`gap-2 ${copiedPix ? 'bg-green-500 hover:bg-green-600' : 'bg-purple-500 hover:bg-purple-600'}`}
                    >
                      {copiedPix ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Instruções */}
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold mb-2">Como pagar:</h4>
                  <ol className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <li>1. Clique em "Copiar Código PIX"</li>
                    <li>2. Abra o app do seu banco</li>
                    <li>3. Escolha "Pagar com PIX"</li>
                    <li>4. Cole o código copiado</li>
                    <li>5. Confirme o pagamento de R$ 29,90</li>
                  </ol>
                </div>
              </div>

              {/* Segurança */}
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <Shield className="w-5 h-5 text-green-600" />
                <span>Pagamento 100% seguro e criptografado</span>
              </div>

              {/* Botões de Ação */}
              <div className="flex gap-2">
                <Button
                  onClick={handlePayment}
                  disabled={processingPayment}
                  className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 gap-2 text-lg py-6"
                >
                  {processingPayment ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Crown className="w-5 h-5" />
                      Já Paguei - Ativar Premium
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowPaymentModal(false)}
                  disabled={processingPayment}
                >
                  Cancelar
                </Button>
              </div>

              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                Ao confirmar, você concorda com nossos Termos de Uso e Política de Privacidade. Cancele quando quiser.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
