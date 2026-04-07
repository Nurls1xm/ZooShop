/**
 * ZooShop AI Assistant Chat Widget
 * Қазақша AI көмекшісі
 */
class AIChat {
  constructor() {
    this.sessionId = this.generateSessionId();
    this.isOpen = false;
    this.messageHistory = [];
    this.init();
  }

  generateSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  init() {
    this.createChatWidget();
    this.setupEventListeners();
    this.loadQuickAnswers();
  }

  createChatWidget() {
    const chatHTML = `
      <button id="aiChatBtn" class="ai-chat-btn" title="AI көмекшісі">
        <div class="ai-chat-btn-content">
          <i class="fas fa-robot"></i>
          <span class="ai-chat-pulse"></span>
        </div>
        <span class="ai-chat-tooltip">AI Көмекші</span>
      </button>

      <div id="aiChatContainer" class="ai-chat-container hidden">
        <div class="ai-chat-header">
          <div class="ai-chat-header-content">
            <div class="ai-chat-avatar">
              <i class="fas fa-robot"></i>
            </div>
            <div class="ai-chat-header-text">
              <h3>ZooShop Көмекшісі</h3>
              <p class="ai-status">Онлайн</p>
            </div>
          </div>
          <div class="ai-chat-controls">
            <button id="aiChatMinimize" class="ai-chat-control-btn" title="Жию">
              <i class="fas fa-minus"></i>
            </button>
            <button id="aiChatClose" class="ai-chat-control-btn" title="Жабу">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>

        <div class="ai-chat-messages" id="aiChatMessages">
          <div class="ai-message-wrapper">
            <div class="ai-message">
              <p>Сәлем! 👋 Мен ZooShop AI көмекшісімін. Сізге қалай көмектесе аламын?</p>
              <p style="font-size: 0.85em; opacity: 0.8; margin-top: 10px;">Мен көмектесе аламын:</p>
              <ul style="margin-top: 8px; font-size: 0.9em;">
                <li>🐾 Тауарларды ұсыну</li>
                <li>📦 Жеткізу туралы ақпарат</li>
                <li>💳 Төлем туралы сұрақтар</li>
                <li>❓ Басқа сұрақтар</li>
              </ul>
            </div>
          </div>
          <div class="ai-quick-answers" id="aiQuickAnswers"></div>
        </div>

        <div class="ai-chat-input-area">
          <form id="aiChatForm" class="ai-chat-form">
            <div class="ai-input-wrapper">
              <input type="text" id="aiChatInput" class="ai-chat-input"
                placeholder="Сұрағыңызды жазыңыз..." maxlength="500"/>
              <button type="submit" class="ai-send-btn">
                <i class="fas fa-paper-plane"></i>
              </button>
            </div>
            <div class="ai-input-hint">
              <small>Enter басыңыз немесе жіберу батырмасын басыңыз</small>
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatHTML);
    this.injectStyles();
  }

  injectStyles() {
    const styles = `
      .ai-chat-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #2c5f2d 0%, #4a9d4f 100%);
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(44, 95, 45, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        z-index: 999;
      }
      .ai-chat-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(44, 95, 45, 0.6);
      }
      .ai-chat-pulse {
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: rgba(44, 95, 45, 0.3);
        animation: pulse-animation 2s infinite;
      }
      @keyframes pulse-animation {
        0% { transform: scale(0.8); opacity: 1; }
        100% { transform: scale(1.3); opacity: 0; }
      }
      .ai-chat-tooltip {
        position: absolute;
        bottom: 70px;
        right: 0;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 12px;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
      }
      .ai-chat-btn:hover .ai-chat-tooltip {
        opacity: 1;
      }
      .ai-chat-container {
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 400px;
        height: 600px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 5px 40px rgba(0, 0, 0, 0.15);
        display: flex;
        flex-direction: column;
        z-index: 998;
        animation: slideUp 0.3s ease;
      }
      .ai-chat-container.hidden {
        display: none;
      }
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .ai-chat-header {
        background: linear-gradient(135deg, #2c5f2d 0%, #4a9d4f 100%);
        color: white;
        padding: 16px;
        border-radius: 12px 12px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ai-chat-header-content {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1;
      }
      .ai-chat-avatar {
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
      }
      .ai-chat-header-text h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
      }
      .ai-status {
        margin: 0;
        font-size: 12px;
        opacity: 0.8;
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .ai-status::before {
        content: '';
        width: 6px;
        height: 6px;
        background: #4ade80;
        border-radius: 50%;
        display: inline-block;
      }
      .ai-chat-controls {
        display: flex;
        gap: 8px;
      }
      .ai-chat-control-btn {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        cursor: pointer;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }
      .ai-chat-control-btn:hover {
        background: rgba(255, 255, 255, 0.3);
      }
      .ai-chat-messages {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        background: #f8f9fa;
      }
      .ai-message-wrapper {
        margin-bottom: 16px;
        display: flex;
        justify-content: flex-start;
        animation: messageSlide 0.3s ease;
      }
      @keyframes messageSlide {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .ai-message {
        background: white;
        padding: 12px 16px;
        border-radius: 12px;
        max-width: 85%;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }
      .ai-message p {
        margin: 0 0 8px 0;
        color: #1f2937;
        font-size: 14px;
        line-height: 1.5;
      }
      .ai-message p:last-child {
        margin-bottom: 0;
      }
      .ai-message ul {
        margin: 8px 0 0 0;
        padding-left: 20px;
        color: #1f2937;
      }
      .ai-message li {
        margin: 4px 0;
        font-size: 13px;
      }
      .user-message-wrapper {
        justify-content: flex-end;
      }
      .user-message {
        background: linear-gradient(135deg, #2c5f2d 0%, #4a9d4f 100%);
        color: white;
        border-radius: 12px;
      }
      .ai-loading {
        display: flex;
        gap: 4px;
        padding: 12px 16px;
      }
      .ai-loading-dot {
        width: 8px;
        height: 8px;
        background: #2c5f2d;
        border-radius: 50%;
        animation: loading 1.4s infinite;
      }
      .ai-loading-dot:nth-child(2) {
        animation-delay: 0.2s;
      }
      .ai-loading-dot:nth-child(3) {
        animation-delay: 0.4s;
      }
      @keyframes loading {
        0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
        30% { opacity: 1; transform: translateY(-10px); }
      }
      .ai-quick-answers {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
      }
      .ai-quick-answer-btn {
        background: white;
        border: 1px solid #e5e7eb;
        padding: 10px 12px;
        border-radius: 8px;
        cursor: pointer;
        text-align: left;
        font-size: 13px;
        color: #374151;
        transition: all 0.2s ease;
      }
      .ai-quick-answer-btn:hover {
        background: #f3f4f6;
        border-color: #2c5f2d;
        color: #2c5f2d;
      }
      .ai-chat-input-area {
        padding: 16px;
        border-top: 1px solid #e5e7eb;
        background: white;
        border-radius: 0 0 12px 12px;
      }
      .ai-chat-form {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ai-input-wrapper {
        display: flex;
        gap: 8px;
      }
      .ai-chat-input {
        flex: 1;
        padding: 12px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        font-size: 14px;
        font-family: inherit;
        transition: border-color 0.2s ease;
      }
      .ai-chat-input:focus {
        outline: none;
        border-color: #2c5f2d;
        box-shadow: 0 0 0 3px rgba(44, 95, 45, 0.1);
      }
      .ai-send-btn {
        background: linear-gradient(135deg, #2c5f2d 0%, #4a9d4f 100%);
        border: none;
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        min-width: 48px;
      }
      .ai-send-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(44, 95, 45, 0.4);
      }
      .ai-send-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .ai-input-hint {
        text-align: center;
      }
      .ai-input-hint small {
        color: #9ca3af;
        font-size: 11px;
      }
      @media (max-width: 768px) {
        .ai-chat-container {
          width: 100%;
          height: 100%;
          bottom: 0;
          right: 0;
          border-radius: 0;
        }
        .ai-chat-btn {
          bottom: 20px;
          right: 20px;
          width: 56px;
          height: 56px;
        }
      }
      .ai-chat-messages::-webkit-scrollbar {
        width: 6px;
      }
      .ai-chat-messages::-webkit-scrollbar-track {
        background: transparent;
      }
      .ai-chat-messages::-webkit-scrollbar-thumb {
        background: #cbd5e1;
        border-radius: 3px;
      }
    `;
    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
  }

  setupEventListeners() {
    document.getElementById('aiChatBtn').addEventListener('click', () => this.toggleChat());
    document.getElementById('aiChatClose').addEventListener('click', () => this.closeChat());
    document.getElementById('aiChatMinimize').addEventListener('click', () => this.minimizeChat());
    document.getElementById('aiChatForm').addEventListener('submit', (e) => this.sendMessage(e));
  }

  async loadQuickAnswers() {
    try {
      const response = await fetch('/api/ai-chat/quick-answers');
      const data = await response.json();
      if (data.success) {
        const container = document.getElementById('aiQuickAnswers');
        container.innerHTML = '';
        data.quickAnswers.forEach(qa => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-quick-answer-btn';
          btn.innerHTML = `${qa.icon} ${qa.question}`;
          btn.addEventListener('click', () => {
            this.addUserMessage(qa.question);
            this.sendMessage(null, qa.question);
          });
          container.appendChild(btn);
        });
      }
    } catch (error) {
      console.error('❌ Жылдам жауаптарды жүктеу қатесі:', error);
    }
  }

  toggleChat() {
    const container = document.getElementById('aiChatContainer');
    this.isOpen = !this.isOpen;
    container.classList.toggle('hidden');
    if (this.isOpen) {
      document.getElementById('aiChatInput').focus();
    }
  }

  closeChat() {
    document.getElementById('aiChatContainer').classList.add('hidden');
    this.isOpen = false;
  }

  minimizeChat() {
    this.toggleChat();
  }

  async sendMessage(e, messageText = null) {
    if (e) e.preventDefault();
    const input = document.getElementById('aiChatInput');
    const message = messageText || input.value.trim();
    if (!message) return;

    input.value = '';
    this.addUserMessage(message);
    this.showLoadingIndicator();

    try {
      const response = await fetch('/api/ai-chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          sessionId: this.sessionId,
          includeProducts: false,
        }),
      });

      const data = await response.json();
      this.removeLoadingIndicator();

      if (data.success) {
        this.addAIMessage(data.response);
      } else {
        this.addAIMessage('❌ ' + (data.error || 'Сұрауды өңдеу кезінде қате'));
      }
    } catch (error) {
      this.removeLoadingIndicator();
      console.error('❌ Хабарлама жіберу қатесі:', error);
      this.addAIMessage('❌ Байланыс қатесі. Кейінірек қайталап көріңіз.');
    }
  }

  addUserMessage(message) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const wrapper = document.createElement('div');
    wrapper.className = 'ai-message-wrapper user-message-wrapper';
    const messageEl = document.createElement('div');
    messageEl.className = 'ai-message user-message';
    messageEl.innerHTML = `<p>${this.escapeHTML(message)}</p>`;
    wrapper.appendChild(messageEl);
    messagesContainer.appendChild(wrapper);
    this.scrollToBottom();
  }

  addAIMessage(message) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const wrapper = document.createElement('div');
    wrapper.className = 'ai-message-wrapper';
    const messageEl = document.createElement('div');
    messageEl.className = 'ai-message';
    messageEl.innerHTML = `<p>${message}</p>`;
    wrapper.appendChild(messageEl);
    messagesContainer.appendChild(wrapper);
    this.scrollToBottom();
  }

  showLoadingIndicator() {
    const messagesContainer = document.getElementById('aiChatMessages');
    const wrapper = document.createElement('div');
    wrapper.className = 'ai-message-wrapper';
    wrapper.id = 'aiLoadingIndicator';
    const loading = document.createElement('div');
    loading.className = 'ai-loading';
    loading.innerHTML = `
      <div class="ai-loading-dot"></div>
      <div class="ai-loading-dot"></div>
      <div class="ai-loading-dot"></div>
    `;
    wrapper.appendChild(loading);
    messagesContainer.appendChild(wrapper);
    this.scrollToBottom();
  }

  removeLoadingIndicator() {
    const indicator = document.getElementById('aiLoadingIndicator');
    if (indicator) indicator.remove();
  }

  scrollToBottom() {
    const messagesContainer = document.getElementById('aiChatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AIChat();
});
