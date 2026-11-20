// backend/routes/chat.js
import axios from "axios";
import express from 'express';
import config from "../config.js";

const chatRouter = express.Router();

chatRouter.post('/', async (req, res) => {
  try {
    // n8n's chat library sends 'chatInput', not 'message'
    // It also sends its own 'sessionId' from the browser
    const { chatInput, sessionId, action, metadata } = req.body;

    if (!chatInput && action !== 'loadPreviousMessages') {
      return res.status(400).json({ error: 'chatInput is required' });
    }

    console.log(`[Chat] Session: ${sessionId}, Input: ${chatInput?.substring(0, 50)}`);

    // Forward the EXACT payload n8n expects
    const n8nResponse = await axios.post(
      config.N8NCHAT_URL,
      {
        chatInput,
        sessionId,
        action,
        metadata
      },
      {
        headers: { 
          'Content-Type': 'application/json',
          // Add your n8n API Key here if your webhook is protected
          // 'X-N8N-API-KEY': config.N8N_API_KEY 
        },
        timeout: 30000 // AI responses can take time
      }
    );

    /**
     * CRITICAL: The @n8n/chat library expects the raw response 
     * from the n8n Chat Trigger. Do not wrap it in a new object 
     * unless you want to map it back on the frontend.
     */
    // ensures that whatever the n8n server says, your backend repeats it exactly to the frontend.
    res.status(n8nResponse.status).send(n8nResponse.data);

  } catch (error) {
    const errorData = error.response?.data;
    console.error('Chat proxy error:', errorData || error.message);

    // Return a format the chat UI understands as an error
    res.status(error.response?.status || 500).json({
      message: 'The AI assistant is temporarily offline.',
      error: true
    });
  }
});

export default chatRouter;