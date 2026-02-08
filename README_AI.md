# 🤖 AI Персональный Коуч - Полностью интегрированный AI

> Умный ассистент для подготовки к собеседованиям, улучшения текстов и планирования карьеры
> **Работает на Google Gemini 2.0 Flash через Zenmux API**

![AI Powered](https://img.shields.io/badge/AI-Gemini%202.0%20Flash-blue)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Что нового - Полноценный AI!

### 🎯 Теперь не заглушки, а настоящий искусственный интеллект:

✅ **Google Gemini 2.0 Flash** - Самая современная модель от Google  
✅ **Контекстное общение** - Помнит всю историю разговора  
✅ **Умные ответы** - Адаптируется под ваши запросы  
✅ **Мгновенная обработка** - Быстрые ответы в реальном времени  
✅ **Специализированные сценарии** - Готовые шаблоны для типичных задач  

## 🚀 Быстрый старт

### Установка

```bash
# Клонировать репозиторий
git clone <your-repo>

# Установить зависимости
npm install

# Запустить в режиме разработки
npm run dev
```

### Первый запуск

Откройте `http://localhost:5173` и начните общаться с AI!

**Попробуйте:**
- "Помоги подготовиться к собеседованию"
- "Улучши мое резюме"
- "Составь план развития на год"
- "Хочу обсудить идею стартапа"

## 💡 Возможности AI

### 1️⃣ Подготовка к собеседованиям
- 📝 Типичные вопросы для вашей позиции
- 🎯 STAR-метод для структурирования ответов
- 💼 Разбор поведенческих вопросов
- 🔍 Анализ требований компании

### 2️⃣ Улучшение текстов
- ✍️ Редактура резюме и сопроводительных писем
- 📊 Улучшение структуры и логики
- 🎨 Работа над стилем и убедительностью
- ✅ Проверка грамматики

### 3️⃣ Планирование целей
- 🎯 Разбивка больших целей на этапы
- 📋 Конкретные действия на каждую неделю
- 📈 Метрики для отслеживания прогресса
- 🚀 Actionable планы

### 4️⃣ Развитие идей
- 💡 Структурирование сырых мыслей
- ⚖️ Анализ сильных и слабых сторон
- 🔨 Определение следующих шагов
- 🎪 Создание MVP планов

## 🏗️ Архитектура системы

```
┌─────────────────────────────────────────┐
│          React Frontend (UI)            │
│  - Index.tsx (главная страница)         │
│  - ChatMessage/ChatInput компоненты     │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│     AI Service Layer (Business Logic)   │
│  - aiService.ts (API интеграция)        │
│  - aiConfig.ts (конфигурация)           │
│  - aiUtils.ts (утилиты)                 │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         Zenmux API Gateway              │
│  https://zenmux.ai/api/v1               │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│      Google Gemini 2.0 Flash            │
│  Модель: google/gemini-2.0-flash        │
└─────────────────────────────────────────┘
```

## 📁 Структура проекта

```
project/
├── src/
│   ├── services/
│   │   └── aiService.ts          # 🧠 Основной AI сервис
│   ├── config/
│   │   └── aiConfig.ts           # ⚙️ Настройки AI
│   ├── utils/
│   │   └── aiUtils.ts            # 🔧 Утилиты AI
│   ├── hooks/
│   │   └── useChat.ts            # 🪝 React хук для чата
│   ├── examples/
│   │   └── aiExamples.ts         # 📝 Примеры использования
│   ├── components/
│   │   ├── ChatMessage.tsx       # 💬 Компонент сообщения
│   │   ├── ChatInput.tsx         # ⌨️ Компонент ввода
│   │   └── WelcomeScreen.tsx     # 👋 Экран приветствия
│   └── pages/
│       └── Index.tsx             # 🏠 Главная страница
├── AI_INTEGRATION.md             # 📚 Документация AI
├── ALGORITHM.md                  # 🔄 Алгоритм работы
└── README.md                     # 📖 Этот файл
```

## 🔧 Технические детали

### API Конфигурация

```typescript
const config = {
  apiUrl: 'https://zenmux.ai/api/v1/chat/completions',
  model: 'google/gemini-2.0-flash',
  apiKey: 'sk-ai-v1-d156aeb89ecc00381bce4a3cb27f53cfb5dc829371727bd916ddfd57144ea03c',
  maxTokens: 1000,
  temperature: 0.7
};
```

### Основные параметры

| Параметр | Значение | Описание |
|----------|----------|----------|
| Model | `google/gemini-2.0-flash` | AI модель от Google |
| Max Tokens | 1000 | Максимальная длина ответа |
| Temperature | 0.7 | Баланс креативности/точности |
| Context | 20 сообщений | Размер истории разговора |

## 💻 Примеры кода

### Базовое использование

```typescript
import { getAIResponse } from '@/services/aiService';

// Отправка сообщения
const response = await getAIResponse('Помоги с резюме');
console.log(response);
```

### В React компоненте

```typescript
import { useChat } from '@/hooks/useChat';

function MyComponent() {
  const { messages, sendMessage, isTyping } = useChat();
  
  const handleSend = async (text: string) => {
    await sendMessage(text);
  };
  
  return (
    <div>
      {messages.map(msg => (
        <div key={msg.id}>{msg.content}</div>
      ))}
      {isTyping && <div>Думаю...</div>}
    </div>
  );
}
```

## 🎨 Кастомизация

### Изменение системного промпта

Отредактируйте `src/services/aiService.ts`:

```typescript
const SYSTEM_PROMPT = `
  Ты - [ваша роль].
  
  Твои характеристики:
  - [характеристика 1]
  - [характеристика 2]
  
  Специализации:
  1. [специализация 1]
  2. [специализация 2]
`;
```

### Добавление быстрых действий

Измените `src/config/aiConfig.ts`:

```typescript
quickActions: [
  {
    id: 'custom',
    icon: '🎯',
    title: 'Моё действие',
    description: 'Описание',
    prompt: 'Промпт для AI'
  }
]
```

## 🔒 Безопасность

### ⚠️ ВАЖНО для production:

```bash
# 1. Создайте .env файл
VITE_ZENMUX_API_KEY=your_key_here

# 2. Обновите aiService.ts
const API_KEY = import.meta.env.VITE_ZENMUX_API_KEY;

# 3. Добавьте .env в .gitignore
echo ".env" >> .gitignore
```

### Рекомендации:
- ✅ Используйте переменные окружения
- ✅ Настройте backend proxy для API запросов
- ✅ Не коммитьте API ключи в Git
- ✅ Ограничьте rate limits на стороне API

## 📊 Мониторинг и отладка

### Логирование

```typescript
// В консоли браузера
console.log('[AI Request]', { message, timestamp });
console.log('[AI Response]', { response, duration });
console.error('[AI Error]', { error, context });
```

### Метрики

- ⏱️ Среднее время ответа
- 📈 Количество запросов
- ❌ Процент ошибок
- 💬 Длина разговоров

## 🧪 Тестирование

```bash
# Запуск всех тестов
npm test

# Тестирование AI сервиса
npm test src/services/aiService.test.ts

# Тестирование утилит
npm test src/utils/aiUtils.test.ts
```

## 📈 Производительность

### Оптимизации:
- ✅ Управление размером истории (макс 20 сообщений)
- ✅ Валидация ответов
- ✅ Обработка ошибок с retry
- ✅ Кэширование системного промпта

### Будущие улучшения:
- 🔜 Streaming ответов
- 🔜 Предзагрузка частых ответов
- 🔜 Офлайн режим
- 🔜 WebSocket соединение

## 🐛 Решение проблем

### AI не отвечает?
```bash
# Проверьте:
1. API ключ корректен
2. Интернет соединение стабильно
3. Консоль браузера на ошибки
4. Лимиты API не превышены
```

### Медленные ответы?
```bash
# Попробуйте:
1. Уменьшить max_tokens
2. Очистить историю разговора
3. Проверить скорость интернета
```

### Некорректные ответы?
```bash
# Настройте:
1. Системный промпт (aiService.ts)
2. Temperature параметр (0.3 - точнее, 0.9 - креативнее)
3. Контекст запроса
```

## 🚀 Деплой

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Загрузите dist/ через Netlify UI
```

### Настройка переменных окружения:
```bash
# В настройках проекта добавьте:
VITE_ZENMUX_API_KEY=your_key
```

## 📚 Документация

- [AI Integration Guide](./AI_INTEGRATION.md) - Полное руководство по AI
- [Algorithm Overview](./ALGORITHM.md) - Алгоритм работы системы
- [Examples](./src/examples/aiExamples.ts) - Примеры использования
- [Zenmux API Docs](https://zenmux.ai/docs) - Документация API
- [Gemini Docs](https://ai.google.dev/) - Документация модели

## 🤝 Вклад

Приветствуются pull requests! Для крупных изменений сначала откройте issue.

### Как внести вклад:
1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/amazing`)
3. Commit изменения (`git commit -m 'Add amazing feature'`)
4. Push в branch (`git push origin feature/amazing`)
5. Откройте Pull Request

## 📝 Changelog

### v1.0.0 (Текущая версия)
- ✅ Полная интеграция с Gemini 2.0 Flash
- ✅ Контекстное общение с историей
- ✅ 4 специализированных сценария
- ✅ Обработка ошибок и валидация
- ✅ React хуки и утилиты
- ✅ Полная документация

## 📄 Лицензия

MIT License - свободно используйте в своих проектах!

## 💬 Поддержка

- 📧 Email: support@example.com
- 💬 Discord: [Ссылка на сервер]
- 🐛 Issues: [GitHub Issues](your-repo/issues)
- 📚 Wiki: [GitHub Wiki](your-repo/wiki)

## 🙏 Благодарности

- Google за Gemini 2.0 Flash
- Zenmux за отличный API Gateway
- React команда за фреймворк
- shadcn/ui за компоненты
- Все контрибьюторы проекта

---

<div align="center">

**Создано с ❤️ используя Google Gemini 2.0 Flash**

[⭐ Star](your-repo) | [🐛 Report Bug](your-repo/issues) | [💡 Request Feature](your-repo/issues)

</div>
