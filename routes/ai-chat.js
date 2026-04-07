const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const groqAssistant = require('../config/groq');
const Product = require('../models/Product');

/**
 * POST /api/ai-chat/message
 * Отправить сообщение ИИ-ассистенту
 */
router.post('/message', [
  body('message')
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Хабарлама 1-ден 2000 таңбаға дейін болуы керек'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        errors: errors.array() 
      });
    }

    const { message, sessionId, includeProducts = false } = req.body;
    let additionalContext = null;

    if (includeProducts) {
      const products = await Product.find({ inStock: true })
        .select('name price category rating brand image')
        .sort({ rating: -1 })
        .limit(10);
      
      additionalContext = products;
    }

    const response = await groqAssistant.getResponse(
      message,
      sessionId || req.ip,
      additionalContext
    );

    return res.json({
      success: true,
      response: response.message,
      tokens: response.tokens,
      model: response.model,
      sessionId: sessionId || req.ip,
    });
  } catch (error) {
    console.error('❌ AI Chat қатесі:', error);

    if (error.message.includes('лимит')) {
      return res.status(429).json({
        success: false,
        error: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      error: error.message || 'Сұрауды өңдеу кезінде қате',
    });
  }
});

/**
 * GET /api/ai-chat/history/:sessionId
 * Получить историю чата
 */
router.get('/history/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const history = groqAssistant.getHistory(sessionId);

    return res.json({
      success: true,
      sessionId,
      history,
      messageCount: history.length,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Тарихты алу кезінде қате',
    });
  }
});

/**
 * DELETE /api/ai-chat/history/:sessionId
 * Очистить историю чата
 */
router.delete('/history/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    groqAssistant.clearHistory(sessionId);

    return res.json({
      success: true,
      message: 'Тарих тазартылды',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Тарихты тазарту кезінде қате',
    });
  }
});

/**
 * POST /api/ai-chat/product-info
 * Получить информацию о товарах с AI рекомендацией
 */
router.post('/product-info', [
  body('query')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Сұрау 1-ден 500 таңбаға дейін болуы керек'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        errors: errors.array() 
      });
    }

    const { query, sessionId } = req.body;

    const products = await Product.find({ inStock: true })
      .select('name price category rating brand image description')
      .limit(15);

    const aiMessage = `Пайдаланушы іздейді: "${query}". Каталогтан тауарларды ұсын.`;
    const aiResponse = await groqAssistant.getProductResponse(
      aiMessage,
      products,
      sessionId || req.ip
    );

    return res.json({
      success: true,
      query,
      products: products.slice(0, 5),
      aiRecommendation: aiResponse.message,
      sessionId: sessionId || req.ip,
    });
  } catch (error) {
    console.error('❌ Product Info қатесі:', error);
    return res.status(500).json({
      success: false,
      error: 'Тауарлар туралы ақпаратты алу кезінде қате',
    });
  }
});

/**
 * GET /api/ai-chat/quick-answers
 * Получить быстрые ответы
 */
router.get('/quick-answers', (req, res) => {
  const quickAnswers = [
    {
      question: 'Жеткізу қанша уақыт алады?',
      answer: 'Алматы қаласында жеткізу 1-3 күн алады. 10,000 ₸-ден жоғары тегін жеткізу.',
      icon: '📦',
    },
    {
      question: 'Қандай төлем әдістері бар?',
      answer: 'Біз қабылдаймыз: Kaspi, қолма-қол ақша, банк карталары.',
      icon: '💳',
    },
    {
      question: 'Тауарды қалай қайтаруға болады?',
      answer: 'Тауарды 14 күн ішінде бастапқы қаптамасында қайтаруға болады.',
      icon: '🔄',
    },
    {
      question: 'Итке қандай жем жақсы?',
      answer: 'Жем таңдау иттің жасына, өлшеміне және денсаулығына байланысты. Көмекшіден сұраңыз!',
      icon: '🐕',
    },
    {
      question: 'Жеңілдіктер бар ма?',
      answer: 'Иә! Өзекті жеңілдіктер мен промокодтар үшін біздің арнаға жазылыңыз.',
      icon: '🎉',
    },
  ];

  return res.json({
    success: true,
    quickAnswers,
  });
});

/**
 * POST /api/ai-chat/feedback
 * Отправить отзыв о качестве ответа
 */
router.post('/feedback', [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Рейтинг 1-ден 5-ке дейін болуы керек'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 }),
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        errors: errors.array() 
      });
    }

    const { rating, comment, sessionId } = req.body;
    console.log(`📊 AI Feedback - Rating: ${rating}, Comment: ${comment}, Session: ${sessionId}`);

    return res.json({
      success: true,
      message: 'Пікіріңіз үшін рахмет!',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Пікір жіберу кезінде қате',
    });
  }
});

module.exports = router;
