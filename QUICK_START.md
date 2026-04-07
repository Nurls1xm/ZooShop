# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment

```bash
cp .env.example .env
```

Edit `.env` and add your Groq API key:
```
GROQ_API_KEY=gsk_your_api_key_here
```

Get free API key: https://console.groq.com

### 3. Start MongoDB

```bash
sudo systemctl start mongod
```

### 4. Seed Database

```bash
npm run seed
```

### 5. Start Server

```bash
npm run dev
```

### 6. Open Browser

Visit: http://localhost:3000

## ✅ Test AI Chat

1. Look for the AI chat button (bottom-right corner)
2. Click to open
3. Try: "Сәлем!" or "Итке жем керек"

## 📚 Documentation

- **AI Chat Setup**: `AI_CHAT_SETUP.md`
- **AI Examples**: `AI_CHAT_EXAMPLES.md`
- **Full README**: `README.md`

## 🔑 Test Credentials

Email: any from `zooshop_users_fixed.json`
Password: `password123`

## 🆘 Troubleshooting

**MongoDB not running?**
```bash
sudo systemctl status mongod
sudo systemctl start mongod
```

**Port 3000 in use?**
```bash
# Change PORT in .env
PORT=3001
```

**AI Chat not working?**
- Check GROQ_API_KEY in .env
- Check browser console for errors
- Verify server is running

---

That's it! You're ready to go! 🎉
