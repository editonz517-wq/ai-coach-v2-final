/**
 * Примеры использования AI интеграции
 * Демонстрирует различные сценарии работы с системой
 */

import { getAIResponse, clearConversationHistory } from './services/aiService';
import { detectIntentType, validateAIResponse } from './utils/aiUtils';

// ============================================
// ПРИМЕР 1: Базовое использование
// ============================================

async function basicExample() {
  console.log('=== Пример 1: Базовое использование ===\n');
  
  try {
    // Простой вопрос
    const response = await getAIResponse('Как подготовиться к собеседованию?');
    console.log('AI Ответ:', response);
  } catch (error) {
    console.error('Ошибка:', error);
  }
}

// ============================================
// ПРИМЕР 2: Контекстный диалог
// ============================================

async function contextualDialogExample() {
  console.log('\n=== Пример 2: Контекстный диалог ===\n');
  
  try {
    // Первое сообщение
    let response1 = await getAIResponse('Хочу улучшить свое резюме');
    console.log('Шаг 1:', response1);
    
    // Второе сообщение (с контекстом)
    let response2 = await getAIResponse('Работаю frontend разработчиком 3 года');
    console.log('Шаг 2:', response2);
    
    // Третье сообщение (продолжение контекста)
    let response3 = await getAIResponse('Знаю React, TypeScript, Next.js');
    console.log('Шаг 3:', response3);
  } catch (error) {
    console.error('Ошибка:', error);
  }
}

// ============================================
// ПРИМЕР 3: Определение намерения
// ============================================

function intentDetectionExample() {
  console.log('\n=== Пример 3: Определение намерения ===\n');
  
  const testMessages = [
    'Готовлюсь к собеседованию на позицию senior разработчика',
    'Помоги улучшить мое резюме',
    'Хочу составить план карьерного развития',
    'У меня есть идея стартапа',
    'Просто хочу поболтать'
  ];
  
  testMessages.forEach(message => {
    const intent = detectIntentType(message);
    console.log(`Сообщение: "${message}"`);
    console.log(`Намерение: ${intent}\n`);
  });
}

// ============================================
// ПРИМЕР 4: Обработка ошибок
// ============================================

async function errorHandlingExample() {
  console.log('\n=== Пример 4: Обработка ошибок ===\n');
  
  try {
    const response = await getAIResponse('Тестовое сообщение');
    
    // Валидация ответа
    const validation = validateAIResponse(response);
    
    if (validation.isValid) {
      console.log('✓ Ответ валидный');
      console.log('Ответ:', response);
    } else {
      console.log('✗ Проблемы с ответом:');
      validation.issues.forEach(issue => console.log(`  - ${issue}`));
    }
  } catch (error) {
    console.error('Ошибка получения ответа:', error);
    console.log('Fallback: Показываем пользователю сообщение об ошибке');
  }
}

// ============================================
// ПРИМЕР 5: Очистка истории
// ============================================

async function clearHistoryExample() {
  console.log('\n=== Пример 5: Очистка истории ===\n');
  
  try {
    // Начинаем новый разговор
    await getAIResponse('Привет!');
    await getAIResponse('Как дела?');
    
    console.log('История заполнена...');
    
    // Очищаем историю
    clearConversationHistory();
    console.log('История очищена!');
    
    // Новый независимый разговор
    await getAIResponse('Помоги с резюме');
    console.log('Начат новый разговор без контекста предыдущего');
  } catch (error) {
    console.error('Ошибка:', error);
  }
}

// ============================================
// ПРИМЕР 6: Специализированные сценарии
// ============================================

async function specializedScenariosExample() {
  console.log('\n=== Пример 6: Специализированные сценарии ===\n');
  
  // Сценарий 1: Подготовка к собеседованию
  console.log('--- Сценарий: Подготовка к собеседованию ---');
  try {
    const interviewHelp = await getAIResponse(
      'Готовлюсь к собеседованию на позицию Senior React разработчика. ' +
      'Какие вопросы мне могут задать?'
    );
    console.log(interviewHelp);
  } catch (error) {
    console.error('Ошибка:', error);
  }
  
  // Сценарий 2: Улучшение текста
  console.log('\n--- Сценарий: Улучшение текста ---');
  try {
    const textReview = await getAIResponse(
      'Вот мое сопроводительное письмо: ' +
      '"Здравствуйте, хочу работать у вас потому что ваша компания хорошая. ' +
      'Я умею программировать на разных языках." ' +
      'Как его улучшить?'
    );
    console.log(textReview);
  } catch (error) {
    console.error('Ошибка:', error);
  }
  
  // Сценарий 3: Планирование
  console.log('\n--- Сценарий: Планирование ---');
  try {
    const planning = await getAIResponse(
      'Хочу за 6 месяцев вырасти до позиции тимлида. Помоги составить план.'
    );
    console.log(planning);
  } catch (error) {
    console.error('Ошибка:', error);
  }
}

// ============================================
// ПРИМЕР 7: Batch обработка
// ============================================

async function batchProcessingExample() {
  console.log('\n=== Пример 7: Batch обработка ===\n');
  
  const questions = [
    'Какие soft skills важны для разработчика?',
    'Как подготовить портфолио?',
    'Что писать в summary резюме?'
  ];
  
  console.log('Обрабатываем несколько вопросов последовательно...\n');
  
  for (const question of questions) {
    try {
      console.log(`Q: ${question}`);
      const answer = await getAIResponse(question);
      console.log(`A: ${answer.substring(0, 100)}...\n`);
      
      // Небольшая задержка между запросами
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error(`Ошибка на вопросе "${question}":`, error);
    }
  }
}

// ============================================
// ПРИМЕР 8: React компонент с AI
// ============================================

const ReactComponentExample = `
import React, { useState } from 'react';
import { getAIResponse } from '@/services/aiService';

function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSend = async () => {
    if (!input.trim()) return;
    
    // Добавляем сообщение пользователя
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Получаем ответ AI
      const aiResponse = await getAIResponse(input);
      
      // Добавляем ответ AI
      const aiMsg = { role: 'assistant', content: aiResponse };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error('AI Error:', error);
      // Показываем ошибку пользователю
      const errorMsg = { 
        role: 'assistant', 
        content: 'Извините, произошла ошибка' 
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div>
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role}>
            {msg.content}
          </div>
        ))}
      </div>
      
      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        disabled={isLoading}
      />
      
      <button onClick={handleSend} disabled={isLoading}>
        {isLoading ? 'Думаю...' : 'Отправить'}
      </button>
    </div>
  );
}

export default AIChat;
`;

console.log('\n=== Пример 8: React компонент ===');
console.log(ReactComponentExample);

// ============================================
// ЗАПУСК ВСЕХ ПРИМЕРОВ
// ============================================

async function runAllExamples() {
  console.log('╔════════════════════════════════════════╗');
  console.log('║   AI Integration - Примеры использования   ║');
  console.log('╚════════════════════════════════════════╝\n');
  
  // Базовые примеры
  await basicExample();
  
  // Контекстный диалог
  await contextualDialogExample();
  
  // Определение намерения
  intentDetectionExample();
  
  // Обработка ошибок
  await errorHandlingExample();
  
  // Очистка истории
  await clearHistoryExample();
  
  // Специализированные сценарии
  await specializedScenariosExample();
  
  // Batch обработка
  await batchProcessingExample();
  
  console.log('\n✓ Все примеры выполнены!');
}

// Экспорт для использования
export {
  basicExample,
  contextualDialogExample,
  intentDetectionExample,
  errorHandlingExample,
  clearHistoryExample,
  specializedScenariosExample,
  batchProcessingExample,
  runAllExamples
};

// Запуск при прямом вызове файла
if (require.main === module) {
  runAllExamples().catch(console.error);
}
