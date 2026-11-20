import { createChat } from '@n8n/chat';
/*this is supposed to be added to the index.js becos this is an spa app
import '@n8n/chat/style.css';
*/

export const ChatScreen = {
  render: async () => {
    return `
      <section id="chat-wrapper" style="height: 100vh; width: 100%; display: flex; flex-direction: column; overflow: hidden;">
        <div id="n8n-chat" style="flex-grow: 1; position: relative;"></div>
      </section>
    `;
  },

  after_render: async () => {
    const container = document.getElementById('n8n-chat');
    if (!container) return;

    // 1. Cleanup: Clear previous instances to prevent memory leaks or UI bugs
    container.innerHTML = '';

    try {
      createChat({
        webhookUrl: 'http://localhost:3000/api/chat',
        webhookConfig: {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // 'Authorization': `Bearer ${localStorage.getItem('token')}` // Optional Auth
          }
        },
        target: '#n8n-chat',
        mode: 'fullscreen',
        showWelcomeScreen: true,
        // ✅ ENABLE TIMESTAMPS
        showTimestamp: true,
        
        // 2. Session Management: Keeps conversation history on refresh
        sessionId: window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now().toString(),

        styles: {
          primaryColor: '#2563eb',
          backgroundColor: '#f8fafc',
          fontFamily: 'Inter, system-ui, sans-serif',
        },

        i18n: {
          en: {
            title: 'Support Assistant',
            subtitle: 'Online and ready to help',
            getStarted: 'New Conversation',
            welcomeMessage: 'Hi there! 👋 How can I assist you today?',
            inputPlaceholder: 'Type your message here...',
          }
        }
      });

      console.log('✅ Chat initialized');
    } catch (error) {
      console.error('❌ Initialization failed:', error);
      container.innerHTML = `<div class="error-state">Failed to load chat. Please try again.</div>`;
    }
  }
};


/*
after_render: async () => {
    const container = document.getElementById('n8n-chat');
    if (!container) return;

    container.innerHTML = '';

    // 1. Inject CSS for the pulsing dot
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes pulse-green {
        0% { transform: scale(0.9); opacity: 1; }
        70% { transform: scale(1.2); opacity: 0.7; }
        100% { transform: scale(0.9); opacity: 1; }
      }
      .online-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        background-color: #10b981;
        border-radius: 50%;
        margin-right: 6px;
        animation: pulse-green 2s infinite;
      }
      .status-hidden { display: none !important; }
    `;
    document.head.appendChild(style);

    try {
      createChat({
        webhookUrl: 'http://localhost:3000/api/chat',
        target: '#n8n-chat',
        mode: 'fullscreen',
        showWelcomeScreen: true,
        showTimestamp: true,
        sessionId: window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now().toString(),
        styles: {
          primaryColor: '#2563eb',
          backgroundColor: '#f8fafc',
          fontFamily: 'Inter, system-ui, sans-serif',
        },
        i18n: {
          en: {
            title: 'Support Assistant',
            // We wrap the text in a span so we can hide/show it easily
            subtitle: '<span id="online-status"><span class="online-dot"></span> Online</span>',
            getStarted: 'New Conversation',
            welcomeMessage: 'Hi there! 👋 How can I assist you today?',
            inputPlaceholder: 'Type your message here...',
          }
        }
      });

      // 2. Logic to handle "Online" display
      const toggleStatus = () => {
        const statusEl = document.getElementById('online-status');
        if (statusEl) {
          if (navigator.onLine) {
            statusEl.classList.remove('status-hidden');
          } else {
            statusEl.classList.add('status-hidden');
          }
        }
      };

      // 3. Set up listeners for internet changes
      window.addEventListener('online', toggleStatus);
      window.addEventListener('offline', toggleStatus);

      // 4. Initial check after n8n finishes rendering its UI
      setTimeout(toggleStatus, 500);

      console.log('✅ Chat initialized');
    } catch (error) {
      console.error('❌ Initialization failed:', error);
      container.innerHTML = `<div class="error-state">Failed to load chat.</div>`;
    }
  }
    */