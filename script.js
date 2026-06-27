// ---- Mock FAQ knowledge base, grounded 1:1 in the actual uploaded PDFs ----
const FAQS = [
  {
    keywords: ['휴가','연차'],
    label: '휴가는 어디서 신청해요?',
    answer: '🗓️ 휴가는 사내 HR 시스템에서 신청해요. 승인자는 팀장님이고, 신청한 다음에는 승인됐는지 꼭 확인해주세요!'
  },
  {
    keywords: ['교육','mysuni','연수'],
    label: '교육은 어디서 신청해요?',
    answer: '📚 사내 교육 시스템(mySUNI)을 통해 신청하면 돼요. 필수 교육은 꼭 이수해야 해요!'
  },
  {
    keywords: ['반차'],
    label: '반차는 언제까지 신청해요?',
    answer: '🕐 반차는 긴급 상황이 아니면 최소 하루 전에는 신청해야 해요. 당일에 갑자기 써야 한다면 팀장님께 따로 꼭 공유해주세요!'
  },
  {
    keywords: ['품의서'],
    label: '품의서는 언제 작성해요?',
    answer: '📝 품의서는 구매, 출장, 교육, 장비 사용처럼 비용이 발생할 때 작성해요. 진행 전에 미리 작성해서 승인받으면 돼요!'
  },
  {
    keywords: ['회의실'],
    label: '회의실 예약은 어떻게 해요?',
    answer: '🗓️ 회의실 예약은 사내 예약 시스템을 이용하면 돼요. 예약하고 나서 일정이 바뀌면 꼭 취소해주세요 — 안 그러면 다른 분이 그 시간에 못 써요!'
  },
  {
    keywords: ['lot hold','롯홀드','랏홀드','로트홀드'],
    label: 'Lot Hold 발생하면 뭐부터 확인해요?',
    answer: '🛑 Lot Hold가 발생하면 이 순서로 확인해요.\n① MES에서 Hold Reason 확인\n② 어떤 공정에서 발생했는지 확인\n③ 동일 설비의 다른 Lot도 Hold됐는지 확인\n④ SPC 이상 여부 확인\n⑤ FDC Alarm 발생 여부 확인\n⑥ 담당 엔지니어에게 공유\n\nLot Hold는 임의로 해제하지 마세요 — 원인 분석 후 Release 여부를 결정해요!'
  },
  {
    keywords: ['설비 alarm','얼람','알람'],
    label: '설비 Alarm 뜨면 어떻게 해요?',
    answer: '🚨 설비 Alarm이 뜨면 먼저 Alarm Code를 확인하고, 이 순서로 점검해요.\n• Alarm 발생 시간\n• 공정 중 발생 여부\n• 동일 Alarm 발생 이력\n• 최근 PM 수행 여부\n• 동일 설비 재발 여부\n\nAlarm을 그냥 Reset만 하지 마세요 — 원인 확인 없이 Reset하면 같은 문제가 반복될 수 있어요!'
  },
  {
    keywords: ['yield','수율'],
    label: 'Yield가 갑자기 줄었어요',
    answer: '📉 Yield가 갑자기 줄었다면 공정 하나만 보지 말고 이 항목들을 다 확인해요.\n• 어느 공정 이후 감소했는가\n• 어느 설비에서 생산되었는가\n• 어느 제품만 발생하는가\n• 어느 Lot부터 시작되었는가\n• SPC Trend\n• FDC Alarm\n• Defect Map\n\nYield 감소는 대부분 공정·설비·재료·Recipe 중 하나의 변화에서 시작돼요.'
  },
  {
    keywords: ['rf generator','rf 제너레이터','제너레이터'],
    label: 'RF Generator 이상은 어떻게 알아요?',
    answer: '⚡ 이런 증상이 같이 나타나면 RF Generator 이상 가능성이 높아요.\n• Plasma 밝기가 평소와 다름\n• CD 감소\n• Etch Rate 증가\n• Bias Power 변동\n• Reflection Power 증가\n\n먼저 RF Log와 Calibration 날짜를 확인하고, 최근 Generator 교체 이력이 있는지 봐주세요.'
  },
  {
    keywords: ['chamber pressure','챔버','압력'],
    label: 'Chamber Pressure 이상하면?',
    answer: '🌬️ Pressure가 순간적으로 흔들리면 APC Valve, Vacuum Pump, Leak, Pressure Sensor, Gas Line을 우선 확인해요.\n\nPressure가 낮으면 → Etch Rate 증가, CD 감소, Uniformity 저하\nPressure가 높으면 → Etch Rate 감소, CD 증가'
  },
  {
    keywords: ['mfc'],
    label: 'MFC Drift는 뭐예요?',
    answer: '📊 이런 변화가 보이면 MFC Drift를 의심해요.\n• Gas Flow Trend 변화\n• Film Thickness 변화\n• Selectivity 변화\n• SPC 이상\n\nMFC Calibration 날짜를 확인해주세요.'
  }
];

const FALLBACK = '음... 아직 제가 그 부분은 학습 중이에요 🐣 대신 인사팀이나 담당 엔지니어에게 문의해보시면 빠르게 답을 얻을 수 있을 거예요! 휴가/반차/품의서 같은 행정 질문이나 Lot Hold·설비 Alarm·RF Generator 같은 공정 질문은 제가 잘 아니까 편하게 물어보세요 :)';
const GREETING = '안녕하세요, 하이닉스 온보딩 챗봇 <span class="hl">HY-아리</span>예요.\n궁금한 걸 물어보세요!';

// ---- Dify integration (optional) ----
// 1) Dify에서 만든 Chatbot 앱을 Publish 하고 "API Access" 메뉴에서 Secret Key를 복사해서 아래에 붙여넣으세요.
// 2) Dify Cloud(cloud.dify.ai)가 아니라 직접 호스팅한 서버라면 DIFY_API_BASE도 그 주소로 바꿔주세요.
// 키를 비워두면(기본값) 자동으로 아래 로컬 FAQ 목업으로 동작해요.
const DIFY_API_KEY = '';
const DIFY_API_BASE = 'https://api.dify.ai/v1';
let difyConversationId = '';

async function askDify(text){
  const res = await fetch(`${DIFY_API_BASE}/chat-messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${DIFY_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      inputs: {},
      query: text,
      response_mode: 'blocking',
      conversation_id: difyConversationId,
      user: 'hynix-onboarding-demo'
    })
  });
  if(!res.ok) throw new Error('Dify request failed: ' + res.status);
  const data = await res.json();
  if(data.conversation_id) difyConversationId = data.conversation_id;
  return data.answer;
}

// ---- DOM refs ----
const landing = document.getElementById('landing');
const chatScreen = document.getElementById('chat-screen');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const messagesEl = document.getElementById('messages');
const quickRepliesEl = document.getElementById('quick-replies');
const form = document.getElementById('input-form');
const input = document.getElementById('user-input');

const botAvatarHTML = `<div class="msg-avatar">
  <img src="assets/character.png" alt="" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
  <svg class="avatar-fallback" viewBox="0 0 120 130"><use href="#mascot-face"/></svg>
</div>`;

function scrollToBottom(){
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function formatNow(){
  const d = new Date();
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const period = h < 12 ? '오전' : '오후';
  let h12 = h % 12;
  if(h12 === 0) h12 = 12;
  return `${period} ${h12}:${m}`;
}

function renderInlineBold(el, text){
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  parts.forEach(part => {
    if(part.startsWith('**') && part.endsWith('**') && part.length > 4){
      const strong = document.createElement('strong');
      strong.textContent = part.slice(2, -2);
      el.appendChild(strong);
    } else if(part) {
      el.appendChild(document.createTextNode(part));
    }
  });
}

function appendMessage(content, sender, opts = {}){
  const row = document.createElement('div');
  row.className = 'msg-row ' + sender;

  if(sender === 'bot'){
    row.insertAdjacentHTML('beforeend', botAvatarHTML);
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    if(opts.html) bubble.innerHTML = content;
    else renderInlineBold(bubble, content);
    row.appendChild(bubble);
  } else {
    const col = document.createElement('div');
    col.className = 'msg-col';
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = content;
    const meta = document.createElement('div');
    meta.className = 'msg-meta';
    meta.textContent = formatNow() + ' ✓';
    col.appendChild(bubble);
    col.appendChild(meta);
    row.appendChild(col);
  }

  messagesEl.appendChild(row);
  scrollToBottom();
}

function appendBotCard(card){
  const row = document.createElement('div');
  row.className = 'msg-row bot';
  row.insertAdjacentHTML('beforeend', botAvatarHTML);

  const bubble = document.createElement('div');
  bubble.className = 'bubble card-bubble';
  const rowsHtml = card.rows.map(r =>
    `<div class="card-row"><span class="card-label">${r[0]}</span><span class="card-value">${r[1]}</span></div>`
  ).join('');
  bubble.innerHTML = `<div class="card-title">${card.title}</div>
    <div class="card-divider"></div>
    ${rowsHtml}
    <div class="card-divider"></div>
    <div class="card-footer">${card.footer}</div>`;
  row.appendChild(bubble);

  messagesEl.appendChild(row);
  scrollToBottom();
}

function showTyping(){
  const row = document.createElement('div');
  row.className = 'msg-row bot typing';
  row.id = 'typing-row';
  row.insertAdjacentHTML('beforeend', botAvatarHTML);
  row.insertAdjacentHTML('beforeend', '<div class="bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>');
  messagesEl.appendChild(row);
  scrollToBottom();
}

function hideTyping(){
  const row = document.getElementById('typing-row');
  if(row) row.remove();
}

function matchFaq(text){
  const norm = text.toLowerCase();
  return FAQS.find(faq => faq.keywords.some(k => norm.includes(k)));
}

async function handleUserText(text){
  if(!text.trim()) return;
  appendMessage(text.trim(), 'user');
  input.value = '';
  showTyping();

  if(DIFY_API_KEY){
    try{
      const answer = await askDify(text);
      hideTyping();
      appendMessage(answer, 'bot');
      return;
    }catch(err){
      console.error('Dify API error, falling back to local FAQ:', err);
    }
  }

  const delay = 550 + Math.random() * 600;
  setTimeout(() => {
    hideTyping();
    const faq = matchFaq(text);
    if(faq && faq.card) appendBotCard(faq.card);
    else appendMessage(faq ? faq.answer : FALLBACK, 'bot');
  }, delay);
}

function renderQuickReplies(){
  quickRepliesEl.innerHTML = '';
  FAQS.forEach(faq => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = faq.label;
    chip.addEventListener('click', () => handleUserText(faq.label));
    quickRepliesEl.appendChild(chip);
  });
}

function startConversation(){
  difyConversationId = '';
  messagesEl.innerHTML = '';
  renderQuickReplies();
  showTyping();
  setTimeout(() => {
    hideTyping();
    appendMessage(GREETING, 'bot', { html: true });
  }, 500);
}

startBtn.addEventListener('click', () => {
  landing.classList.add('hidden');
  chatScreen.classList.remove('hidden');
  startConversation();
  input.focus();
});

backBtn.addEventListener('click', () => {
  chatScreen.classList.add('hidden');
  landing.classList.remove('hidden');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  handleUserText(input.value);
});
