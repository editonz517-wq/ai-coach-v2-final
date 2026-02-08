import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { BackgroundParticles } from "@/components/BackgroundParticles";
import { Sparkles, Menu, X, Trash2, MessageSquare } from "lucide-react";
import { getAIResponse } from "@/services/aiService";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface Message {
  id: string;
  content: string;
  isAgent: boolean;
  timestamp: Date;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load user and chats from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    const savedChats = localStorage.getItem("chats");
    
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsLoggedIn(true);
    }
    
    if (savedChats) {
      try {
        const parsedChats = JSON.parse(savedChats);
        setChats(parsedChats.map((chat: any) => ({
          ...chat,
          createdAt: new Date(chat.createdAt),
          updatedAt: new Date(chat.updatedAt),
          messages: chat.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        })));
      } catch (error) {
        console.error('Error loading chats:', error);
      }
    }
  }, []);

  // Save current chat to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0 && isLoggedIn) {
      const title = messages[0]?.content.slice(0, 50) || "Новый чат";
      const now = new Date();
      
      let updatedChats: Chat[];
      
      if (currentChatId) {
        // Update existing chat
        updatedChats = chats.map(chat => 
          chat.id === currentChatId 
            ? { ...chat, messages, title, updatedAt: now }
            : chat
        );
      } else {
        // Create new chat
        const newChatId = `chat-${Date.now()}`;
        const newChat: Chat = {
          id: newChatId,
          title,
          messages,
          createdAt: now,
          updatedAt: now
        };
        setCurrentChatId(newChatId);
        updatedChats = [newChat, ...chats];
      }
      
      setChats(updatedChats);
      localStorage.setItem("chats", JSON.stringify(updatedChats));
    }
  }, [messages, isLoggedIn]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setCurrentUser(username);
      setIsLoggedIn(true);
      localStorage.setItem("currentUser", username);
    }
  };

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      content,
      isAgent: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const aiResponseText = await getAIResponse(content);

      const agentMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        content: aiResponseText,
        isAgent: true,
        timestamp: new Date(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, agentMessage]);
    } catch (error) {
      console.error('Ошибка получения ответа:', error);
      
      const errorMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        content: 'Извините, произошла ошибка. Попробуйте ещё раз.',
        isAgent: true,
        timestamp: new Date(),
      };
      
      setIsTyping(false);
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleQuickAction = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const loadChat = (chat: Chat) => {
    setMessages(chat.messages);
    setCurrentChatId(chat.id);
    setIsHistoryOpen(false);
  };

  const startNewChat = () => {
    setMessages([]);
    setCurrentChatId(null);
    setIsHistoryOpen(false);
  };

  const deleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedChats = chats.filter(chat => chat.id !== chatId);
    setChats(updatedChats);
    localStorage.setItem("chats", JSON.stringify(updatedChats));
    
    if (currentChatId === chatId) {
      startNewChat();
    }
  };

  const clearAllHistory = () => {
    if (confirm("Вы уверены, что хотите очистить всю историю?")) {
      setChats([]);
      localStorage.removeItem("chats");
      startNewChat();
      setIsHistoryOpen(false);
    }
  };

  // Login screen
  if (!isLoggedIn) {
    return (
      <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
        <BackgroundParticles />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md p-8"
        >
          <div className="glass rounded-3xl p-12 shadow-2xl">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent mb-6 shadow-lg"
              >
                <Sparkles className="h-10 w-10 text-white" />
              </motion.div>
              <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                AI Коуч
              </h1>
              <p className="text-muted-foreground">
                Ваш интеллектуальный помощник
              </p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Имя пользователя
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-foreground"
                  placeholder="Введите ваше имя"
                  required
                />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Войти
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col h-screen bg-background overflow-hidden">
      <BackgroundParticles />
      
      {/* Header with History Button */}
      <header className="relative z-10 flex items-center justify-between px-4 md:px-6 py-4 glass border-b border-border/50">
        <div className="flex items-center gap-3">
          <Sheet open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
            <SheetTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-10 h-10 rounded-xl glass hover:bg-primary/10 transition-all border border-border/50"
              >
                <Menu className="h-5 w-5 text-foreground" />
              </motion.button>
            </SheetTrigger>
            
            <SheetContent side="left" className="w-full sm:w-[400px] glass border-r border-border/50 p-0">
              <div className="flex flex-col h-full">
                <SheetHeader className="px-6 py-4 border-b border-border/50">
                  <SheetTitle className="flex items-center justify-between">
                    <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      История
                    </span>
                    {chats.length > 0 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={clearAllHistory}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20 transition-all"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Очистить</span>
                      </motion.button>
                    )}
                  </SheetTitle>
                </SheetHeader>
                
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={startNewChat}
                    className="w-full flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    <MessageSquare className="h-5 w-5" />
                    Новый чат
                  </motion.button>
                  
                  {chats.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-4 opacity-20">📚</div>
                      <p className="text-muted-foreground">История пуста</p>
                      <p className="text-sm text-muted-foreground mt-1">Начните новый чат!</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {chats.map((chat) => (
                        <motion.div
                          key={chat.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          whileHover={{ x: 4 }}
                          onClick={() => loadChat(chat)}
                          className={`group relative p-4 rounded-xl cursor-pointer transition-all ${
                            currentChatId === chat.id
                              ? 'bg-primary/10 border border-primary/50'
                              : 'glass border border-border/50 hover:border-primary/30'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-3 mb-2">
                            <h3 className="font-medium text-sm text-foreground line-clamp-1 flex-1">
                              {chat.title}
                            </h3>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => deleteChat(chat.id, e)}
                              className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-destructive/20 text-destructive transition-all"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>
                          <div className="flex justify-between items-center gap-2">
                            <span className="text-xs text-muted-foreground">
                              {chat.messages.length} сообщений
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {chat.updatedAt.toLocaleDateString('ru-RU', { 
                                day: 'numeric', 
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                            {chat.messages[chat.messages.length - 1]?.content}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
              <span className="text-white font-bold text-lg">
                {currentUser.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-semibold text-foreground">{currentUser}</h1>
              <p className="text-xs text-muted-foreground">AI Коуч</p>
            </div>
          </div>
        </div>
        
        {messages.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startNewChat}
            className="px-4 py-2 rounded-lg glass hover:bg-primary/10 transition-all border border-border/50 text-sm font-medium"
          >
            Новый чат
          </motion.button>
        )}
      </header>

      {/* Messages Area */}
      <div className="relative z-10 flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {messages.length === 0 ? (
            <WelcomeScreen onActionClick={handleQuickAction} />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-4 p-4 md:p-6 max-w-4xl mx-auto pb-32"
            >
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  content={message.content}
                  isAgent={message.isAgent}
                  timestamp={message.timestamp}
                />
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4"
                >
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="text-sm text-muted-foreground">AI думает...</span>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area - Fixed at bottom */}
      <div className="relative z-10 w-full border-t border-border/50">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={handleSendMessage} disabled={isTyping} />
        </div>
      </div>
    </div>
  );
};

export default Index;
