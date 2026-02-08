/**
 * React хук для управления AI чатом
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { getAIResponse, clearConversationHistory } from '@/services/aiService';
import { detectIntentType, validateAIResponse } from '@/utils/aiUtils';
import { AI_CONFIG } from '@/config/aiConfig';

interface Message {
  id: string;
  content: string;
  isAgent: boolean;
  timestamp: Date;
  intentType?: string;
}

interface UseChatReturn {
  messages: Message[];
  isTyping: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
  retryLastMessage: () => Promise<void>;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastUserMessageRef = useRef<string>('');

  /**
   * Отправка сообщения
   */
  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const intentType = detectIntentType(content);
    lastUserMessageRef.current = content;

    // Добавляем сообщение пользователя
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content,
      isAgent: false,
      timestamp: new Date(),
      intentType,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);
    setError(null);

    try {
      // Получаем ответ от AI
      const aiResponseText = await getAIResponse(content);

      // Валидация ответа
      const validation = validateAIResponse(aiResponseText);
      if (!validation.isValid) {
        console.warn('Проблемы с качеством ответа:', validation.issues);
      }

      // Добавляем ответ AI
      const agentMessage: Message = {
        id: `agent-${Date.now()}`,
        content: aiResponseText,
        isAgent: true,
        timestamp: new Date(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, agentMessage]);
    } catch (err) {
      console.error('Ошибка получения ответа:', err);
      setIsTyping(false);
      setError(err instanceof Error ? err.message : 'Неизвестная ошибка');

      // Добавляем сообщение об ошибке
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        content: 'Извините, произошла ошибка при обработке вашего запроса. Попробуйте ещё раз.',
        isAgent: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  }, []);

  /**
   * Повторная попытка отправки последнего сообщения
   */
  const retryLastMessage = useCallback(async () => {
    if (lastUserMessageRef.current) {
      // Удаляем последнее сообщение об ошибке
      setMessages((prev) => prev.slice(0, -1));
      await sendMessage(lastUserMessageRef.current);
    }
  }, [sendMessage]);

  /**
   * Очистка чата
   */
  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
    setIsTyping(false);
    clearConversationHistory();
    lastUserMessageRef.current = '';
  }, []);

  return {
    messages,
    isTyping,
    error,
    sendMessage,
    clearChat,
    retryLastMessage,
  };
}

/**
 * Хук для автоматической прокрутки к последнему сообщению
 */
export function useAutoScroll(
  messages: Message[],
  containerRef: React.RefObject<HTMLElement>
) {
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, containerRef]);
}

/**
 * Хук для сохранения истории чата в localStorage
 */
export function useChatPersistence(
  messages: Message[],
  storageKey: string = 'ai-chat-history'
) {
  // Сохранение в localStorage
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(messages));
      } catch (err) {
        console.error('Ошибка сохранения истории:', err);
      }
    }
  }, [messages, storageKey]);

  // Загрузка из localStorage
  const loadHistory = useCallback((): Message[] => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error('Ошибка загрузки истории:', err);
    }
    return [];
  }, [storageKey]);

  // Очистка истории
  const clearHistory = useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
    } catch (err) {
      console.error('Ошибка очистки истории:', err);
    }
  }, [storageKey]);

  return { loadHistory, clearHistory };
}

/**
 * Хук для типирующего эффекта
 */
export function useTypingEffect(text: string, speed: number = 30) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    let index = 0;

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text[index]);
        index++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayedText, isComplete };
}
