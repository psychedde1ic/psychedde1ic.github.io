// Shared navigation
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}
document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());

// Static-site contact form. Configure data-form-endpoint with a verified Formspree
// endpoint to enable direct delivery. Without one, submissions are not sent.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const endpoint = contactForm.dataset.formEndpoint.trim();
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const organisation = String(data.get('organisation') || '').trim();
    const topic = String(data.get('topic') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (endpoint) {
      const submit = contactForm.querySelector('[type="submit"]');
      submit.disabled = true;
      status.textContent = 'Sending your enquiry…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error('Form service rejected the submission');
        contactForm.reset();
        status.textContent = 'Your enquiry was sent. Thank you.';
      } catch (error) {
        status.textContent = 'The form service could not send your message. Please use the direct email link on the contact page.';
      } finally {
        submit.disabled = false;
      }
      return;
    }

    status.textContent = 'This form is not connected to an inbox yet, so your message has not been sent. Please email info@quantcomcapital.com using the direct email link on this page.';
  });
}

// Quantcom public-information assistant. Set this to the deployed Cloudflare Worker
// endpoint to enable AI. If it is blank or unavailable, the prepared FAQ remains active.
const AI_CHAT_ENDPOINT = 'https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat';
const chatRoot = document.querySelector('[data-site-chat]');
if (chatRoot) {
  const launcher = chatRoot.querySelector('.chat-launcher');
  const panel = chatRoot.querySelector('.chat-panel');
  const close = chatRoot.querySelector('.chat-close');
  const messages = chatRoot.querySelector('#chat-messages');
  const form = chatRoot.querySelector('#chat-form');
  const input = chatRoot.querySelector('#chat-input');
  const submit = form.querySelector('[type="submit"]');
  const conversation = [];

  const answers = [
    { keys: ['what is quantcom', 'firm overview', 'about the firm', 'who are you'], answer: 'Quantcom Capital is a founder-led quantitative trading and research firm founded by Minhajul Abedin. Its activities include proprietary trading, external capital management and trading on behalf of proprietary trading firms. Research, market analysis and technology support these activities.' },
    { keys: ['what does quantcom do', 'trading activities', 'own capital', 'prop firm', 'outside capital', 'external capital'], answer: 'The firm operates across three distinct activities: trading its own capital, managing external client capital under the relevant arrangements, and trading within proprietary trading firm programmes. The account structure, authority and terms differ by relationship.' },
    { keys: ['research', 'technology', 'blackbox', 'algorithm', 'strategy'], answer: 'The firm’s areas of interest include quantitative and algorithmic strategy research, macro and event-driven market analysis, trading software, data workflows and risk-aware research processes. Quantcom Blackbox is one of its trading-platform engineering initiatives. For current project scope, please contact the founder.' },
    { keys: ['partner', 'partnership', 'collaboration', 'work together'], answer: 'For research, technology or business collaboration, please use the contact page and select the most relevant enquiry type. For capital-related discussions, the specific arrangement and applicable requirements need to be established directly.' },
    { keys: ['contact', 'email', 'founder', 'meeting', 'call'], answer: 'Please use the contact page to email info@quantcomcapital.com. The link opens the currently working contact mailbox.' },
    { keys: ['performance', 'returns', 'track record', 'aum', 'assets under management', 'invest'], answer: 'This assistant does not provide performance figures, investment terms or personalised investment advice. Please contact the founder directly for appropriate, current information and supporting documentation.' },
    { keys: ['risk', 'loss', 'drawdown'], answer: 'The firm’s research approach considers strategy assumptions, data quality, transaction costs, exposure, drawdowns and operational risks. Specific live controls and limits depend on the relevant account or mandate and should be confirmed directly.' }
  ];

  const addMessage = (text, kind) => {
    const node = document.createElement('div');
    node.className = `chat-message ${kind}`;
    node.textContent = text;
    messages.appendChild(node);
    messages.scrollTop = messages.scrollHeight;
  };

  const localAnswer = question => {
    const q = question.toLowerCase().trim();
    const found = answers.find(item => item.keys.some(key => q.includes(key)));
    return found ? found.answer : 'I can help with the firm overview, trading activities, research and technology, risk approach or contact details. For anything specific or confidential, please use the contact page to reach the founder directly.';
  };

  const ask = async question => {
    const clean = question.trim().slice(0, 500);
    if (!clean) return;
    addMessage(clean, 'visitor');
    input.value = '';
    submit.disabled = true;
    input.disabled = true;
    const typing = document.createElement('div');
    typing.className = 'chat-message assistant';
    typing.textContent = 'Thinking…';
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    let reply;
    if (AI_CHAT_ENDPOINT) {
      conversation.push({ role: 'user', content: clean });
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);
        let payload;
        try {
          const response = await fetch(AI_CHAT_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: conversation.slice(-8) }),
            signal: controller.signal
          });
          if (!response.ok) throw new Error(`Chat service returned ${response.status}`);
          payload = await response.json();
        } finally {
          clearTimeout(timeoutId);
        }
        if (typeof payload.answer !== 'string' || !payload.answer.trim()) throw new Error('Empty assistant response');
        reply = payload.answer.trim();
        conversation.push({ role: 'assistant', content: reply });
        if (conversation.length > 8) conversation.splice(0, conversation.length - 8);
      } catch (error) {
        conversation.pop();
        reply = `${localAnswer(clean)} (The AI assistant is temporarily unavailable; this is a prepared response.)`;
      }
    } else {
      reply = localAnswer(clean);
    }
    typing.remove();
    addMessage(reply, 'assistant');
    submit.disabled = false;
    input.disabled = false;
    input.focus();
  };

  launcher.addEventListener('click', () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    launcher.setAttribute('aria-expanded', String(opening));
    if (opening) input.focus();
  });
  close.addEventListener('click', () => {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  });
  chatRoot.querySelectorAll('[data-chat-question]').forEach(button => {
    button.addEventListener('click', () => ask(button.dataset.chatQuestion));
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!input.value.trim()) return;
    ask(input.value);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      panel.hidden = true;
      launcher.setAttribute('aria-expanded', 'false');
      launcher.focus();
    }
  });
}
