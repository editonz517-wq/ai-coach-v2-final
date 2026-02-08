import { motion } from "framer-motion";
import { MessageSquare, Sparkles, TrendingUp, Lightbulb } from "lucide-react";
import { QuickAction } from "./QuickAction";
import { CrystalAnimation } from "./CrystalAnimation";

interface WelcomeScreenProps {
  onActionClick: (prompt: string) => void;
}

export const WelcomeScreen = ({ onActionClick }: WelcomeScreenProps) => {
  const actions = [
    {
      icon: MessageSquare,
      title: "Подготовка к интервью",
      description: "Персональные вопросы и советы для успешного собеседования",
      prompt: "Помоги подготовиться к собеседованию. Какие вопросы мне стоит отработать?",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Sparkles,
      title: "Улучшить текст",
      description: "Сделайте ваш текст более профессиональным и убедительным",
      prompt: "Хочу улучшить текст для профессиональной презентации. Помоги сделать его сильнее.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: TrendingUp,
      title: "Создать план действий",
      description: "Разработайте пошаговый план для достижения ваших целей",
      prompt: "У меня есть цель, но не знаю с чего начать. Помоги превратить её в план действий.",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Lightbulb,
      title: "Развить идею",
      description: "Превратите вашу концепцию в детализированный проект",
      prompt: "У меня есть сырая идея, хочу её развить и понять, стоит ли она внимания.",
      gradient: "from-orange-500 to-yellow-500"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 py-8">
      {/* Crystal Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12"
      >
        <CrystalAnimation />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center mb-8 max-w-2xl"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
          AI Коуч
        </h1>
        <p className="text-muted-foreground text-base md:text-lg">
          Ваш интеллектуальный помощник для развития и самопрезентации
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-4xl"
      >
        {actions.map((action, index) => (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
          >
            <QuickAction
              icon={action.icon}
              title={action.title}
              description={action.description}
              onClick={() => onActionClick(action.prompt)}
              gradient={action.gradient}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
