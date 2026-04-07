# AI Chat Assistant Setup

## 🤖 Overview

ZooShop.kz now includes an AI-powered chat assistant using Groq API. The assistant can:
- Answer questions in Kazakh language
- Recommend products
- Provide information about delivery, payment, and returns
- Give pet care advice
- Maintain conversation context

## 🚀 Quick Setup

### 1. Get Groq API Key

1. Visit [Groq Console](https://console.groq.com)
2. Sign up for a free account
3. Create a new API key
4. Copy the API key

### 2. Configure Environment

Add your Groq API key to `.env` file:

```bash
GROQ_API_KEY=gsk_your_api_key_here
```

### 3. Install Dependencies

```bash
npm install
```

The `groq-sdk` package will be installed automatically.

### 4. Start Server

```bash
npm run dev
```

### 5. Test AI Chat

1. Open http://localhost:3000
2. Look for the AI chat button in the bottom-right corner
3. Click it to open the chat widget
4. Try asking questions in Kazakh:
   - "Итке қандай жем жақсы?"
   - "Жеткізу қанша уақыт алады?"
   - "Төлем әдістері қандай?"

## 📁 Files Structure

```
zooshop-kz/
├── config/
│   └── groq.js              # Groq API configuration
├── routes/
│   └── ai-chat.js           # AI chat API routes
└── public/
    └── js/
        └── ai-chat.js       # Frontend chat widget
```

## 🔧 Configuration

### Groq Model

Default model: `mixtral-8x7b-32768`

You can change it in `config/groq.js`:

```javascript
model: 'mixtral-8x7b-32768',  // or 'llama2-70b-4096'
```

### System Prompt

The AI assistant is configured to speak Kazakh and help with pet shop questions. You can customize the system prompt in `config/groq.js`.

### Rate Limiting

The API has built-in rate limiting to prevent abuse. Adjust in `server.js` if needed.

## 📡 API Endpoints

### Send Message
```
POST /api/ai-chat/message
Body: {
  "message": "Итке қандай жем жақсы?",
  "sessionId": "optional_session_id",
  "includeProducts": false
}
```

### Get Chat History
```
GET /api/ai-chat/history/:sessionId
```

### Clear History
```
DELETE /api/ai-chat/history/:sessionId
```

### Get Quick Answers
```
GET /api/ai-chat/quick-answers
```

### Product Recommendations
```
POST /api/ai-chat/product-info
Body: {
  "query": "ит жемі",
  "sessionId": "optional_session_id"
}
```

## 🎨 Customization

### Change Colors

Edit `public/js/ai-chat.js` styles:

```css
background: linear-gradient(135deg, #2c5f2d 0%, #4a9d4f 100%);
```

### Change Position

Modify `.ai-chat-btn` styles:

```css
bottom: 30px;
right: 30px;
```

### Add More Quick Answers

Edit `routes/ai-chat.js`:

```javascript
const quickAnswers = [
  {
    question: 'Your question?',
    answer: 'Your answer',
    icon: '🐾',
  },
  // Add more...
];
```

## 🔒 Security

- API key is stored in `.env` (never commit it!)
- Rate limiting is enabled
- Input validation is implemented
- Session-based conversation history

## 🐛 Troubleshooting

### "API key not found" error

Make sure `GROQ_API_KEY` is set in `.env` file.

### "Rate limit exceeded" error

Wait a few minutes or upgrade your Groq plan.

### Chat widget not appearing

1. Check browser console for errors
2. Make sure `ai-chat.js` is loaded
3. Verify server is running

### AI responses in wrong language

The system prompt is configured for Kazakh. If users write in Russian or English, the AI will respond in the same language.

## 📊 Monitoring

Check AI usage in server logs:

```bash
npm run dev
```

Look for:
- `📊 AI Feedback` - User feedback
- `❌ AI Chat қатесі` - Errors

## 💡 Tips

1. **Keep conversations short** - Groq has token limits
2. **Use session IDs** - For better context management
3. **Monitor usage** - Free tier has limits
4. **Test thoroughly** - Try different questions in Kazakh

## 🆘 Support

- Groq Documentation: https://console.groq.com/docs
- Groq Discord: https://discord.gg/groq
- Project Issues: Create an issue on GitHub

---

Made with ❤️ for ZooShop.kz
