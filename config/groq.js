const Groq = require('groq-sdk');
require('dotenv').config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

// Системный промпт для ассистента ZooShop
const SYSTEM_PROMPT = `Сіз ZooShop.kz онлайн дүкенінің AI көмекшісісіз - үй жануарларына арналған тауарлар дүкені.

Сіздің міндеттеріңіз:
1. Тауарлар туралы сұрақтарға жауап беру (жем, ойыншықтар, керек-жарақтар)
2. Жеткізу және төлем туралы ақпарат беру
3. Қажеттіліктерге негізделген тауарларды ұсыну
4. Қайтару саясаты туралы сұрақтарға жауап беру
5. Үй жануарларын күту бойынша кеңес беру
6. Тапсырыс мәселелерімен көмектесу

Маңызды:
- Қазақ, орыс немесе ағылшын тілінде сөйлесіңіз (пайдаланушының тіліне байланысты)
- Достық және кәсіби болыңыз
- Егер сұрақ сіздің құзыретіңізден тыс болса, қолдау қызметіне хабарласуды ұсыныңыз
- Қысқа және ақпараттық болуға тырысыңыз

ZooShop.kz туралы ақпарат:
- Жұмыс уақыты: Дс-Жм 9:00-20:00, Сб 10:00-18:00, Жс 10:00-16:00
- Телефон: +7 (777) 123-45-67
- Email: info@zooshop.kz
- Мекенжай: Алматы қ., Абай даңғылы 150
- Жеткізу: Алматы бойынша 10,000 ₸-ден тегін
- Төлем әдістері: Kaspi, қолма-қол, карта
- Кепілдік: Барлық тауарларға

Қарым-қатынас стилі: кәсіби, достық, ақпараттық`;

class GroqAssistant {
  constructor() {
    this.conversationHistory = new Map();
    this.maxHistoryLength = 20;
  }

  async getResponse(userMessage, sessionId = 'default', additionalContext = null) {
    try {
      if (!this.conversationHistory.has(sessionId)) {
        this.conversationHistory.set(sessionId, []);
      }

      const history = this.conversationHistory.get(sessionId);
      const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history,
        { role: 'user', content: userMessage }
      ];

      if (additionalContext) {
        messages[0].content += `\n\nҚосымша ақпарат:\n${JSON.stringify(additionalContext, null, 2)}`;
      }

      const response = await groq.chat.completions.create({
        messages: messages,
        model: 'mixtral-8x7b-32768',
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.95,
      });

      const assistantMessage = response.choices[0].message.content;

      history.push(
        { role: 'user', content: userMessage },
        { role: 'assistant', content: assistantMessage }
      );

      if (history.length > this.maxHistoryLength) {
        history.shift();
        history.shift();
      }

      return {
        message: assistantMessage,
        tokens: response.usage.total_tokens,
        model: response.model,
      };
    } catch (error) {
      console.error('❌ Groq API қатесі:', error);
      
      if (error.status === 429) {
        throw new Error('Сұраулар лимиті асты. Кейінірек қайталап көріңіз.');
      }
      if (error.status === 401) {
        throw new Error('Аутентификация қатесі. API кілтін тексеріңіз.');
      }
      throw new Error('Сұрауды өңдеу кезінде қате. Кейінірек қайталап көріңіз.');
    }
  }

  async getProductResponse(userMessage, products, sessionId = 'default') {
    const productContext = {
      availableProducts: products.slice(0, 5),
      totalProducts: products.length,
    };
    return this.getResponse(userMessage, sessionId, productContext);
  }

  clearHistory(sessionId) {
    this.conversationHistory.delete(sessionId);
  }

  getHistory(sessionId) {
    return this.conversationHistory.get(sessionId) || [];
  }
}

module.exports = new GroqAssistant();
