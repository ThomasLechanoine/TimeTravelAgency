import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { destinations, Destination } from "@/lib/destinations";
import { ArrowLeft, ArrowRight, Check, Sparkles, Wand2 } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";

// Define the quiz structure - Updated for better variety and Woodstock matching
const questions = [
  {
    id: 1,
    question: "Quel type d'expérience recherchez-vous ?",
    options: [
      { label: "Culturelle et artistique", value: "culture" },
      { label: "Aventure et nature", value: "adventure" },
      { label: "Élégance et raffinement", value: "elegance" },
      { label: "Festive et musicale", value: "festive" }, 
    ],
  },
  {
    id: 2,
    question: "Votre période préférée ?",
    options: [
      { label: "Histoire moderne (XIXe-XXe siècle)", value: "modern" },
      { label: "Temps anciens et origines", value: "ancient" },
      { label: "Renaissance et classicisme", value: "renaissance" },
    ],
  },
  {
    id: 3,
    question: "Vous préférez :",
    options: [
      { label: "L'effervescence urbaine", value: "urban" },
      { label: "La nature et les grands espaces", value: "wild" },
      { label: "L'art et la créativité", value: "art" },
    ],
  },
  {
    id: 4,
    question: "Votre activité idéale :",
    options: [
      { label: "Visiter des monuments grandioses", value: "monuments" },
      { label: "Observer la vie sauvage", value: "wildlife" },
      { label: "Vivre des événements historiques", value: "events" },
    ],
  },
];

// Mapping helper to score destinations
const scoreDestination = (answers: Record<number, string>, destination: Destination) => {
  let score = 0;
  // Simple heuristic scoring based on destination traits
  // Including "festive" and "events" to help Woodstock
  const traits: Record<string, string[]> = {
    "paris-1889": ["elegance", "modern", "urban", "monuments", "culture", "art", "events"], 
    "cretaceous": ["adventure", "ancient", "wild", "wildlife"], 
    "florence-1504": ["culture", "renaissance", "art", "monuments", "elegance"], 
    "woodstock-1969": ["adventure", "modern", "wild", "culture", "festive", "events", "art"], 
    "rome-antique": ["culture", "ancient", "urban", "monuments", "events"],
    "an-2000": ["modern", "urban", "elegance", "festive", "events"],
  };

  const destTraits = traits[destination.slug] || [];
  
  Object.values(answers).forEach((answer) => {
    if (destTraits.includes(answer)) {
      score += 1;
    }
  });

  return score;
};

const Quiz = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [recommendation, setRecommendation] = useState<Destination | null>(null);
  const [aiExplanation, setAiExplanation] = useState("");
  
  // AI Configuration State
  const [useRealAI, setUseRealAI] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [questions[currentQuestionIndex].id]: value };
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => setCurrentQuestionIndex(currentQuestionIndex + 1), 300);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = async (finalAnswers: Record<number, string>) => {
    // Calculate best match
    let bestMatch = destinations[0];
    let maxScore = -1;

    destinations.forEach((dest) => {
      const score = scoreDestination(finalAnswers, dest);
      if (score > maxScore) {
        maxScore = score;
        bestMatch = dest;
      }
    });

    setRecommendation(bestMatch);
    setIsFinished(true);
    setIsGenerating(true);

    // Generate Explanation
    if (useRealAI && apiKey) {
      try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{
              role: "system",
              content: "Tu es une IA experte en voyage temporel. Tu dois recommander une destination de manière brève et percutante (max 3 phrases)." 
            }, {
              role: "user",
              content: `L'utilisateur a choisi : ${Object.values(finalAnswers).join(", ")}. La meilleure destination est ${bestMatch.title} (${bestMatch.era}). Explique pourquoi c'est le choix parfait en te basant sur ses goûts.`
            }],
            temperature: 0.7,
            max_tokens: 150
          })
        });
        
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);
        setAiExplanation(data.choices[0].message.content);
      } catch (error) {
        toast({
          title: "Erreur IA",
          description: "Impossible de générer l'explication avec l'API. Utilisation du mode local.",
          variant: "destructive",
        });
        generateLocalAiExplanation(bestMatch, finalAnswers);
      }
    } else {
      // Simulate delay for "AI" feel
      setTimeout(() => {
        generateLocalAiExplanation(bestMatch, finalAnswers);
      }, 1500);
    }
    setIsGenerating(false);
  };

  const generateLocalAiExplanation = (destination: Destination, finalAnswers: Record<number, string>) => {
    // Simulate AI generation based on answers - improved dynamic construction
    const traits = Object.values(finalAnswers);
    let explanation = "";

    // Dynamic intro
    const intros = [
      "Après analyse de vos réponses, ",
      "Nos algorithmes ont identifié une correspondance parfaite : ",
      "Votre profil unique nous indique clairement une direction : ",
    ];
    explanation += intros[Math.floor(Math.random() * intros.length)];

    // Middle part linking answers to destination
    if (traits.includes("festive") || traits.includes("social")) {
      explanation += `votre envie de célébration et de contact humain `;
    } else if (traits.includes("adventure") || traits.includes("wild")) {
      explanation += `votre soif d'aventure et de grands espaces `;
    } else if (traits.includes("culture") || traits.includes("art")) {
      explanation += `votre sensibilité artistique et historique `;
    } else {
       explanation += `vos préférences pour ${traits[0]} et ${traits[1]} `;
    }

    explanation += `trouvera son épanouissement total à ${destination.title}. `;

    // Specific conclusion per destination
     if (destination.slug === "woodstock-1969") {
       explanation += "L'énergie de la musique, la liberté des années 60 et l'esprit communautaire correspondent exactement à ce que vous cherchez.";
    } else if (destination.slug === "cretaceous") {
      explanation += "Seule une immersion totale dans un monde indompté peut satisfaire votre désir d'exploration pure.";
    } else if (destination.slug === "paris-1889") {
      explanation += "Le raffinement de la Belle Époque est le cadre idéal pour votre esprit curieux et esthète.";
    } else if (destination.slug === "florence-1504") {
      explanation += "Marcher sur les traces des génies de la Renaissance est l'expérience ultime pour un amateur d'art comme vous.";
    } else if (destination.slug === "rome-antique") {
      explanation += "La puissance de l'Empire et la gloire des arènes sauront répondre à votre fascination pour l'histoire grandeur nature.";
    } else if (destination.slug === "an-2000") {
      explanation += "Vivre ce moment charnière de l'humanité résonnera avec votre intérêt pour la modernité et le changement.";
    }

    setAiExplanation(explanation);
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      <ParticleBackground />
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_70%)] pointer-events-none" />

      {/* Back Button */}
      <div className="absolute top-4 left-4 z-50">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")} 
          className="gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
        </Button>
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        {!isFinished ? (
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >


            <Card className="glass border-primary/20 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-center flex items-center justify-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  Question {currentQuestionIndex + 1} / {questions.length}
                </CardTitle>
                <div className="w-full bg-secondary h-2 rounded-full mt-4 overflow-hidden">
                  <motion.div 
                    className="h-full bg-primary"
                    initial={{ width: `${(currentQuestionIndex / questions.length) * 100}%` }}
                    animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <h2 className="text-xl text-center font-medium mb-8">{currentQuestion.question}</h2>
                <div className="grid gap-4">
                  {currentQuestion.options.map((option) => (
                    <Button
                      key={option.value}
                      variant="outline"
                      className="h-auto py-4 text-lg justify-start px-6 hover:bg-primary/10 hover:text-primary hover:border-primary transition-all duration-300 group"
                      onClick={() => handleAnswer(option.value)}
                    >
                      <span className="w-6 h-6 rounded-full border border-muted-foreground mr-4 flex items-center justify-center group-hover:border-primary group-hover:bg-primary transition-colors">
                        <Check className="w-3 h-3 text-primary-foreground opacity-0 group-hover:opacity-100" />
                      </span>
                      {option.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : recommendation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass border-primary/40 backdrop-blur-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none" />
              <CardHeader className="text-center pb-2">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4"
                >
                  <Sparkles className="w-8 h-8 text-primary" />
                </motion.div>
                <CardTitle className="text-3xl gradient-text mb-2">Recommandation IA</CardTitle>
                <p className="text-muted-foreground">Voici votre voyage temporel idéal</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-xl overflow-hidden border border-border/50 relative group">
                  <div className="aspect-video bg-muted relative overflow-hidden">
                    <img 
                      src={recommendation?.image} 
                      alt={recommendation?.title} 
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end p-6">
                       <div>
                         <p className="text-primary font-mono text-sm uppercase tracking-wider mb-1">{recommendation?.era}</p>
                         <h3 className="text-3xl font-bold text-white">{recommendation?.title}</h3>
                       </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/10 min-h-[100px] flex flex-col justify-center relative">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-primary mb-2">
                    <Sparkles className="w-4 h-4" /> 
                    Analyse de l'IA {useRealAI ? "(Généré par OpenAI)" : "(Algorithme Local)"}
                  </h4>
                  {isGenerating || !aiExplanation ? (
                    <div className="flex items-center justify-center py-4">
                      <Wand2 className="w-6 h-6 text-primary animate-spin" />
                    </div>
                  ) : (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm italic text-muted-foreground leading-relaxed"
                    >
                      "{aiExplanation}"
                    </motion.p>
                  )}
                </div>

                <div className="flex gap-4 pt-2">
                  <Button variant="outline" className="flex-1" onClick={() => window.location.reload()}>
                    Refaire le quiz
                  </Button>
                  <Button className="flex-1 gap-2" onClick={() => navigate(`/destination/${recommendation?.slug}`)}>
                    Voir les détails <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Quiz;