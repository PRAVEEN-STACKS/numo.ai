import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Loader2, 
  Award,
  Shield,
  Code2,
  Palette,
  MessageSquare,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import numoLogo from "@/assets/numo-logo.png";

interface Question {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    id: 1,
    category: "Web Development",
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style Sheets"],
    correctAnswer: 0,
  },
  {
    id: 2,
    category: "Web Development",
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["<css>", "<style>", "<script>", "<link>"],
    correctAnswer: 1,
  },
  {
    id: 3,
    category: "JavaScript",
    question: "How do you declare a JavaScript variable?",
    options: ["variable name = value", "var name = value", "v name = value", "declare name = value"],
    correctAnswer: 1,
  },
  {
    id: 4,
    category: "React",
    question: "What hook is used for side effects in React?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: 1,
  },
  {
    id: 5,
    category: "Design",
    question: "What is the purpose of wireframing in UI/UX design?",
    options: [
      "To add colors and branding",
      "To create a basic layout structure",
      "To write code",
      "To test performance"
    ],
    correctAnswer: 1,
  },
];

export default function SkillAssessment() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isPlagiarismChecking, setIsPlagiarismChecking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (selectedAnswer === null) return;
    
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      handleComplete(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
      setAnswers(answers.slice(0, -1));
    }
  };

  const handleComplete = async (finalAnswers: number[]) => {
    setIsSubmitting(true);
    
    // Simulate plagiarism check
    setIsPlagiarismChecking(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsPlagiarismChecking(false);
    
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsVerified(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsSubmitting(false);
    setIsComplete(true);
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  if (isComplete) {
    const score = calculateScore();
    
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full"
        >
          <div className="bg-card rounded-3xl p-8 shadow-lg border border-border text-center">
            {/* Badge Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3, stiffness: 200 }}
              className="relative w-32 h-32 mx-auto mb-6"
            >
              <div className="absolute inset-0 rounded-full gradient-bg animate-pulse-glow" />
              <div className="absolute inset-2 rounded-full bg-card flex items-center justify-center">
                <Award className="w-16 h-16 text-primary" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h1 className="font-display text-3xl font-bold gradient-text mb-2">
                Congratulations!
              </h1>
              <p className="text-muted-foreground mb-6">
                You've earned your first Numo Badge
              </p>
              
              {/* Score */}
              <div className="bg-muted rounded-2xl p-6 mb-6">
                <p className="text-sm text-muted-foreground mb-2">Your Score</p>
                <p className="font-display text-5xl font-bold gradient-text">{score}%</p>
              </div>
              
              {/* Badge Details */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                  <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm">Verified Assessment</p>
                    <p className="text-xs text-muted-foreground">Plagiarism check passed</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-success ml-auto" />
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm">AI Verified</p>
                    <p className="text-xs text-muted-foreground">Legitimate work confirmed</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-success ml-auto" />
                </div>
              </div>
              
              <Button 
                variant="hero" 
                size="lg" 
                className="w-full"
                onClick={() => navigate("/dashboard")}
              >
                Go to Dashboard
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full gradient-bg animate-spin opacity-30" />
            <div className="absolute inset-2 rounded-full bg-card flex items-center justify-center">
              {isPlagiarismChecking ? (
                <Shield className="w-10 h-10 text-primary" />
              ) : isVerified ? (
                <CheckCircle2 className="w-10 h-10 text-success" />
              ) : (
                <Brain className="w-10 h-10 text-primary" />
              )}
            </div>
          </div>
          
          <h2 className="font-display text-2xl font-bold mb-2">
            {isPlagiarismChecking 
              ? "Running Plagiarism Check..." 
              : isVerified 
                ? "Verification Complete!" 
                : "AI Verification in Progress..."}
          </h2>
          <p className="text-muted-foreground">
            {isPlagiarismChecking 
              ? "Ensuring originality of your responses" 
              : isVerified
                ? "Your work has been verified as legitimate"
                : "Analyzing your assessment responses"}
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <img src={numoLogo} alt="Numo" className="h-12 w-auto" />
          <div className="flex items-center gap-2 text-muted-foreground">
            <Brain className="w-5 h-5 text-primary" />
            <span className="font-medium">Skill Assessment</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-primary">
                {questions[currentQuestion].category}
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-bg"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-2xl p-8 shadow-lg border border-border"
            >
              <h2 className="font-display text-2xl font-bold mb-8">
                {questions[currentQuestion].question}
              </h2>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedAnswer(index)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      selectedAnswer === index
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        selectedAnswer === index
                          ? "gradient-bg text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className={selectedAnswer === index ? "text-foreground" : "text-muted-foreground"}>
                        {option}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <Button
              variant="hero"
              onClick={handleNext}
              disabled={selectedAnswer === null}
            >
              {currentQuestion === questions.length - 1 ? "Submit" : "Next"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Plagiarism Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-secondary" />
              <span>AI Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              <span>Earn Numo Badges</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
