# Алгоритм работы AI системы

## 📊 Блок-схема работы

```
┌─────────────────────────────────────────────────────────┐
│                   ПОЛЬЗОВАТЕЛЬ                          │
│              (вводит сообщение)                         │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│              Index.tsx (UI Layer)                       │
│  • Получает ввод пользователя                          │
│  • Создает Message объект                              │
│  • Обновляет UI (показывает сообщение)                 │
│  • Устанавливает isTyping = true                       │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│          aiService.ts (Business Logic)                  │
│  • Получает сообщение через getAIResponse()            │
│  • Добавляет в conversationHistory                     │
│  • Применяет системный промпт                          │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│        callZenmuxAPI() (API Integration)                │
│  • Формирует запрос к Zenmux API                       │
│  • Добавляет авторизацию                               │
│  • Настраивает параметры (model, tokens, etc.)         │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│           Zenmux API Endpoint                           │
│  URL: https://zenmux.ai/api/v1/chat/completions        │
│  • Получает запрос                                     │
│  • Проверяет API ключ                                  │
│  • Передает в Gemini 2.0 Flash                         │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│         Google Gemini 2.0 Flash Model                   │
│  • Обрабатывает запрос                                 │
│  • Генерирует ответ на основе:                         │
│    - Системного промпта                                │
│    - Истории разговора                                 │
│    - Контекста пользователя                            │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│              Response Processing                        │
│  • Возврат ответа через Zenmux                         │
│  • Парсинг JSON response                               │
│  • Извлечение content из choices[0].message            │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│          aiService.ts (Response Handler)                │
│  • Получает AI ответ                                  │
│  • Добавляет в conversationHistory                     │
│  • Управляет размером истории (макс 20 сообщений)      │
│  • Возвращает текст ответа                             │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│              Index.tsx (UI Update)                      │
│  • Создает агентское сообщение                         │
│  • Обновляет массив messages                           │
│  • Устанавливает isTyping = false                      │
│  • Прокручивает к последнему сообщению                 │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│           ChatMessage Component                         │
│  • Отображает ответ AI                                 │
│  • Применяет форматирование                            │
│  • Анимация появления                                  │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Детальный алгоритм обработки сообщения

### 1. Получение пользовательского ввода
```javascript
handleSendMessage(content: string) {
  // 1.1 Создание сообщения пользователя
  userMessage = {
    id: timestamp,
    content: input,
    isAgent: false,
    timestamp: now
  }
  
  // 1.2 Добавление в UI
  setMessages([...messages, userMessage])
  
  // 1.3 Включение индикатора загрузки
  setIsTyping(true)
}
```

### 2. Обработка AI сервисом
```javascript
getAIResponse(userMessage: string) {
  // 2.1 Добавление в историю
  conversationHistory.push({
    role: 'user',
    content: userMessage
  })
  
  // 2.2 Формирование запроса
  request = {
    model: 'google/gemini-2.0-flash',
    messages: conversationHistory,
    max_tokens: 1000,
    temperature: 0.7
  }
  
  // 2.3 Отправка к API
  return callZenmuxAPI(request)
}
```

### 3. API запрос
```javascript
callZenmuxAPI(messages: Message[]) {
  // 3.1 Формирование HTTP запроса
  fetch(ZENMUX_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify(requestData)
  })
  
  // 3.2 Обработка ответа
  response = await fetch()
  data = await response.json()
  
  // 3.3 Извлечение контента
  return data.choices[0].message.content
}
```

### 4. Обновление истории и UI
```javascript
// 4.1 Сохранение ответа в историю
conversationHistory.push({
  role: 'assistant',
  content: aiResponse
})

// 4.2 Управление размером истории
if (conversationHistory.length > 21) {
  conversationHistory = [
    systemPrompt,
    ...lastNMessages(20)
  ]
}

// 4.3 Обновление UI
agentMessage = {
  id: timestamp,
  content: aiResponse,
  isAgent: true,
  timestamp: now
}

setMessages([...messages, agentMessage])
setIsTyping(false)
```

## ⚡ Оптимизации производительности

### 1. Управление контекстом
- Максимум 20 сообщений в истории
- Системный промпт всегда первый
- Автоматическая очистка старых сообщений

### 2. Обработка ошибок
```javascript
try {
  response = await getAIResponse()
} catch (error) {
  // Логирование
  console.error('AI Error:', error)
  
  // Fallback сообщение
  showErrorMessage()
  
  // Сохранение последнего запроса для retry
  saveForRetry(userMessage)
}
```

### 3. Кэширование (будущая оптимизация)
- Кэш частых запросов
- Предзагрузка популярных ответов
- Офлайн режим с сохраненными ответами

## 🎯 Дополнительные утилиты

### Определение типа намерения
```javascript
detectIntentType(message: string) {
  if (contains('интервью', 'собеседование'))
    return 'interview'
  else if (contains('текст', 'резюме'))
    return 'textReview'
  else if (contains('план', 'цель'))
    return 'planning'
  else if (contains('идея'))
    return 'idea'
  else
    return 'general'
}
```

### Валидация ответа
```javascript
validateAIResponse(response: string) {
  checks = [
    isEmpty(response),
    tooShort(response, 20),
    tooLong(response, 2000),
    containsError(response)
  ]
  
  return {
    isValid: all(checks) == false,
    issues: failedChecks
  }
}
```

## 📊 Метрики и мониторинг

### Отслеживаемые метрики
1. **Время ответа API** - среднее время получения ответа
2. **Процент ошибок** - количество неудачных запросов
3. **Длина разговоров** - среднее количество сообщений
4. **Типы запросов** - распределение по категориям

### Логирование
```javascript
// Успешный запрос
console.log('[AI Success]', {
  timestamp: now,
  responseTime: duration,
  messageLength: response.length
})

// Ошибка
console.error('[AI Error]', {
  timestamp: now,
  error: error.message,
  userMessage: lastMessage
})
```

## 🔐 Безопасность в алгоритме

### 1. Валидация входных данных
```javascript
validateUserInput(message: string) {
  // Проверка на пустоту
  if (!message.trim()) return false
  
  // Проверка длины
  if (message.length > 5000) return false
  
  // Фильтрация опасного контента
  if (containsMalicious(message)) return false
  
  return true
}
```

### 2. Санитизация ответов
```javascript
sanitizeAIResponse(response: string) {
  // Удаление потенциально опасного HTML
  cleaned = stripHTML(response)
  
  // Экранирование специальных символов
  escaped = escapeSpecialChars(cleaned)
  
  return escaped
}
```

## 🚀 Расширения алгоритма

### 1. Streaming ответов (планируется)
```javascript
streamAIResponse() {
  stream = await fetch(API_URL, {
    body: { stream: true }
  })
  
  for await (chunk of stream) {
    appendToMessage(chunk)
    updateUI()
  }
}
```

### 2. Персонализация
```javascript
personalizeResponse(response, userProfile) {
  // Адаптация под уровень пользователя
  if (userProfile.level === 'beginner') {
    return simplifyLanguage(response)
  }
  
  // Адаптация под предпочтения
  if (userProfile.preferBulletPoints) {
    return convertToBullets(response)
  }
  
  return response
}
```

---

**Этот алгоритм обеспечивает надежную, масштабируемую и безопасную работу AI системы**
