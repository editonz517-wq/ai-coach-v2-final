/**
 * Утилиты для обработки AI ответов
 */

/**
 * Определяет тип запроса пользователя
 */
export function detectIntentType(message: string): string {
  const lower = message.toLowerCase();
  
  const intents = {
    interview: ['интервью', 'собеседован', 'вопрос', 'hr', 'рекрутер'],
    textReview: ['текст', 'письм', 'резюме', 'cv', 'редакт', 'исправ'],
    planning: ['план', 'цел', 'задач', 'стратег', 'шаг'],
    idea: ['идея', 'идею', 'проект', 'стартап', 'мысл'],
    motivation: ['мотивац', 'сомнен', 'боюсь', 'трудн', 'проблем'],
    career: ['карьер', 'работ', 'профес', 'развит', 'рост'],
  };

  for (const [intent, keywords] of Object.entries(intents)) {
    if (keywords.some(keyword => lower.includes(keyword))) {
      return intent;
    }
  }

  return 'general';
}

/**
 * Форматирует ответ AI для лучшего отображения
 */
export function formatAIResponse(response: string): string {
  // Убираем лишние пробелы
  let formatted = response.trim();
  
  // Нормализуем переносы строк
  formatted = formatted.replace(/\n{3,}/g, '\n\n');
  
  return formatted;
}

/**
 * Извлекает ключевые точки из ответа
 */
export function extractKeyPoints(response: string): string[] {
  const lines = response.split('\n');
  const keyPoints: string[] = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    // Ищем строки начинающиеся с цифр, дефисов или звездочек
    if (/^[\d\-\*•]/.test(trimmed) && trimmed.length > 3) {
      keyPoints.push(trimmed.replace(/^[\d\-\*•]\s*/, ''));
    }
  }
  
  return keyPoints;
}

/**
 * Проверяет, содержит ли ответ вопрос
 */
export function containsQuestion(response: string): boolean {
  return response.includes('?');
}

/**
 * Генерирует краткое резюме длинного ответа
 */
export function generateSummary(response: string, maxLength: number = 100): string {
  if (response.length <= maxLength) {
    return response;
  }
  
  const sentences = response.split(/[.!?]\s+/);
  let summary = '';
  
  for (const sentence of sentences) {
    if ((summary + sentence).length > maxLength) {
      break;
    }
    summary += sentence + '. ';
  }
  
  return summary.trim() || response.substring(0, maxLength) + '...';
}

/**
 * Определяет тональность сообщения
 */
export function analyzeSentiment(message: string): 'positive' | 'neutral' | 'negative' {
  const lower = message.toLowerCase();
  
  const positiveWords = ['хорош', 'отличн', 'супер', 'здорово', 'спасибо', 'благодар'];
  const negativeWords = ['плох', 'ужасн', 'не получа', 'проблем', 'сложн', 'трудн'];
  
  const positiveCount = positiveWords.filter(word => lower.includes(word)).length;
  const negativeCount = negativeWords.filter(word => lower.includes(word)).length;
  
  if (positiveCount > negativeCount) return 'positive';
  if (negativeCount > positiveCount) return 'negative';
  return 'neutral';
}

/**
 * Извлекает упоминания должностей/позиций
 */
export function extractJobTitles(message: string): string[] {
  const commonTitles = [
    'менеджер', 'разработчик', 'дизайнер', 'аналитик', 'директор',
    'специалист', 'инженер', 'координатор', 'руководитель', 'консультант'
  ];
  
  const lower = message.toLowerCase();
  return commonTitles.filter(title => lower.includes(title));
}

/**
 * Подсчитывает приблизительное время чтения ответа
 */
export function estimateReadingTime(text: string): number {
  const wordsPerMinute = 200; // средняя скорость чтения
  const words = text.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

/**
 * Проверяет качество ответа AI
 */
export function validateAIResponse(response: string): {
  isValid: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  
  if (!response || response.trim().length === 0) {
    issues.push('Пустой ответ');
  }
  
  if (response.length < 20) {
    issues.push('Слишком короткий ответ');
  }
  
  if (response.length > 2000) {
    issues.push('Слишком длинный ответ');
  }
  
  if (/error|ошибк|exception/i.test(response)) {
    issues.push('Возможная ошибка в ответе');
  }
  
  return {
    isValid: issues.length === 0,
    issues
  };
}

/**
 * Конвертирует markdown форматирование в HTML (упрощенная версия)
 */
export function markdownToHtml(text: string): string {
  let html = text;
  
  // Жирный текст
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  
  // Курсив
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  
  // Списки
  html = html.replace(/^\- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  
  // Переносы строк
  html = html.replace(/\n/g, '<br>');
  
  return html;
}
