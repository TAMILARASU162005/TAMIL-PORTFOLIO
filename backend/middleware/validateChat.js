const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 1200;

export function validateChatRequest(req, res, next) {
  const { messages, stream } = req.body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({
      error: 'INVALID_REQUEST',
      message: 'Request body must include a non-empty messages array.',
    });
  }

  if (messages.length > MAX_MESSAGES) {
    return res.status(400).json({
      error: 'TOO_MANY_MESSAGES',
      message: `Conversation window is limited to ${MAX_MESSAGES} messages per request.`,
    });
  }

  const sanitized = [];
  for (const item of messages) {
    if (!item || typeof item !== 'object') {
      return res.status(400).json({
        error: 'INVALID_MESSAGE',
        message: 'Each message must be an object with role and content.',
      });
    }

    if (item.role !== 'user' && item.role !== 'assistant') {
      return res.status(400).json({
        error: 'INVALID_ROLE',
        message: 'Message role must be either "user" or "assistant".',
      });
    }

    if (typeof item.content !== 'string') {
      return res.status(400).json({
        error: 'INVALID_CONTENT',
        message: 'Message content must be a string.',
      });
    }

    const cleaned = item.content.replace(/\u0000/g, '').trim();
    if (!cleaned) {
      return res.status(400).json({
        error: 'EMPTY_MESSAGE',
        message: 'Message content cannot be empty.',
      });
    }

    if (cleaned.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        error: 'MESSAGE_TOO_LONG',
        message: `Messages must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
      });
    }

    sanitized.push({
      role: item.role,
      content: cleaned,
    });
  }

  const lastMessage = sanitized[sanitized.length - 1];
  if (lastMessage.role !== 'user') {
    return res.status(400).json({
      error: 'INVALID_TURN',
      message: 'The latest message in the conversation must be from the user.',
    });
  }

  req.sanitizedMessages = sanitized;
  req.wantsStream = stream !== false;
  return next();
}
