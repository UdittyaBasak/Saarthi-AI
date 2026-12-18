type ChatRequest = {
  message: string;
  explanation_level?: 'Simple' | 'Step-by-Step' | 'Detailed';
  language?: string;
};

function chatReply(body: ChatRequest) {
  const message = body.message.toLowerCase();
  let reply = 'I can help with that. Tell me which app or screen you are using, and I will guide you one step at a time.';

  if (message.includes('photo') || message.includes('picture')) {
    reply = 'Open the chat. Tap the plus or camera button, choose a photo, then tap Send. Ask me if you would like help with one step.';
  } else if (message.includes('upi') || message.includes('payment')) {
    reply = 'UPI lets you send money from your bank using a phone app. Never share your UPI PIN or OTP.';
  } else if (message.includes('remind') || message.includes('medicine')) {
    reply = 'I can help you set a reminder. Open Reminders, tap Add Reminder, review the time, and save it when it looks right.';
  } else if (body.explanation_level === 'Step-by-Step') {
    reply = '1. Open the app you need.\n2. Find the button for your task.\n3. Check the details before you confirm.';
  } else if (body.explanation_level === 'Detailed') {
    reply += ' I am using local demonstration guidance, so check important details in the app you are using.';
  }

  return { reply, mode: 'demo' as const };
}

export async function handleLocalRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (path === '/api/assistant/chat' && init?.method === 'POST') {
    let body: ChatRequest;
    try {
      body = JSON.parse(String(init.body || '{}')) as ChatRequest;
    } catch {
      throw new Error('Invalid assistant request.');
    }
    if (!body.message?.trim()) throw new Error('Please enter a message.');
    return chatReply(body) as T;
  }

  if (path === '/api/health') return { status: 'ok', mode: 'demo' } as T;
  throw new Error(`Unsupported on-device API route: ${path}`);
}
