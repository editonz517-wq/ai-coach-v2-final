import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  content: string;
  isAgent: boolean;
  timestamp?: Date;
}

export const ChatMessage = ({ content, isAgent, timestamp }: ChatMessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex gap-3 w-full",
        isAgent ? "justify-start" : "justify-end flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div className={cn(
        "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-md",
        isAgent 
          ? "bg-gradient-to-br from-slate-600 to-slate-700" 
          : "bg-gradient-to-br from-primary to-accent"
      )}>
        {isAgent ? (
          <Bot className="w-5 h-5 text-white" />
        ) : (
          <User className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Message bubble */}
      <div className="flex flex-col gap-1 max-w-[75%] md:max-w-[70%]">
        <div
          className={cn(
            "rounded-2xl px-4 py-3 shadow-sm",
            isAgent
              ? "bg-card/80 text-card-foreground border border-border/50 rounded-tl-sm backdrop-blur-sm"
              : "bg-gradient-to-br from-primary to-accent text-white rounded-tr-sm"
          )}
        >
          <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{content}</p>
        </div>
        
        {timestamp && (
          <span className={cn(
            "text-xs opacity-60 px-2",
            isAgent ? "text-left" : "text-right"
          )}>
            {timestamp.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}
          </span>
        )}
      </div>
    </motion.div>
  );
};
