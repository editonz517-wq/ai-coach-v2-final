/**
 * AI Service для работы с Zenmux API (Google Gemini 2.0 Flash)
 * Обеспечивает интеллектуальные ответы агента
 */

const ZENMUX_API_KEY = 'sk-ai-v1-d156aeb89ecc00381bce4a3cb27f53cfb5dc829371727bd916ddfd57144ea03c';
const ZENMUX_API_URL = 'https://zenmux.ai/api/v1/chat/completions';
const MODEL = 'google/gemini-2.0-flash';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatCompletionResponse {
  choices: Array<{
    message: {
      content: string;
      role: string;
    };
  }>;
}

/**
 * Системный промпт для настройки поведения AI агента
 */
const SYSTEM_PROMPT = `Ты - персональный коуч по развитию и самопрезентации. 

Твои ключевые характеристики:
- Даёшь конкретные, практичные советы
- Пишешь коротко и по делу
- Используешь форматирование для структуры
- Задаёшь уточняющие вопросы
- Мотивируешь к действию

Специализации:
1. Подготовка к собеседованиям (структура ответов, типичные вопросы)
2. Улучшение текстов (резюме, сопроводительные письма, питчи)
3. Планирование целей (разбивка на этапы, метрики)
4. Развитие идей (структурирование, поиск решений)

Стиль общения:
- Дружелюбный, но профессиональный
- Используй **жирный текст** для акцентов
- Структурируй ответы списками
- Задавай следующий вопрос в конце

Пример хорошего ответа:
"Отличный вопрос! 

**Для подготовки к собеседованию:**
1. Изучи STAR-метод для поведенческих вопросов
2. Подготовь 3-5 своих кейсов
3. Репетируй вслух

**Следующий шаг:**
На какую позицию готовишься?"`;

/**
 * История сообщений для контекста разговора
 */
let conversationHistory: Message[] = [
  {
    role: 'system',
    content: SYSTEM_PROMPT
  }
];

/**
 * Отправка запроса к Zenmux API
 */
async function callZenmuxAPI(messages: Message[]): Promise<string> {
  try {
    const response = await fetch(ZENMUX_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ZENMUX_API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
        stream: false
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const data: ChatCompletionResponse = await response.json();
    
    if (!data.choices || data.choices.length === 0) {
      throw new Error('Нет ответа от API');
    }

    return data.choices[0].message.content;
  } catch (error) {
    console.error('Ошибка при вызове Zenmux API:', error);
    throw error;
  }
}

/**
 * Получить ответ AI агента на сообщение пользователя
 */
export async function getAIResponse(userMessage: string): Promise<string> {
  try {
    // Добавляем сообщение пользователя в историю
    conversationHistory.push({
      role: 'user',
      content: userMessage
    });

    // Получаем ответ от AI
    const aiResponse = await callZenmuxAPI(conversationHistory);

    // Добавляем ответ AI в историю
    conversationHistory.push({
      role: 'assistant',
      content: aiResponse
    });

    // Ограничиваем историю последними 20 сообщениями (10 пар)
    if (conversationHistory.length > 21) { // 1 системное + 20 сообщений
      conversationHistory = [
        conversationHistory[0], // системный промпт
        ...conversationHistory.slice(-20) // последние 20 сообщений
      ];
    }

    return aiResponse;
  } catch (error) {
    console.error('Ошибка получения AI ответа:', error);
    
    // Fallback ответ при ошибке
    return `Извини, возникла временная проблема с соединением. 

Попробуй ещё раз через несколько секунд, или опиши свой вопрос по-другому.

Если проблема повторяется, проверь:
- Стабильность интернет-соединения
- Попробуй обновить страницу`;
  }
}

/**
 * Очистить историю разговора
 */
export function clearConversationHistory(): void {
  conversationHistory = [
    {
      role: 'system',
      content: SYSTEM_PROMPT
    }
  ];
}

/**
 * Получить количество сообщений в истории
 */
export function getConversationLength(): number {
  return conversationHistory.length - 1; // минус системный промпт
}

/**
 * Экспорт для тестирования
 */
export const aiServiceTest = {
  callZenmuxAPI,
  SYSTEM_PROMPT,
  MODEL
};
