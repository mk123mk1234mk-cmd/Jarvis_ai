const chat = document.getElementById('chat');
const input = document.getElementById('prompt');
const statusEl = document.getElementById('status');
let voiceOn = true;

function addBubble(text, who) {
  const el = document.createElement('div');
  el.className = 'bubble ' + who;
  el.textContent = text;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
}
function speak(text) {
  if (!voiceOn || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN';
  u.rate = 0.95;
  speechSynthesis.speak(u);
}
function replyTo(text) {
  // Demo mode only. Connect a secure backend before using a real AI API.
  const reply = 'मैंने तुम्हारा संदेश सुना: "' + text + '"। अभी JARVIS demo mode में है। AI जवाब चालू करने के लिए सुरक्षित backend जोड़ना होगा।';
  addBubble(reply, 'bot');
  speak(reply);
}
function send() {
  const text = input.value.trim();
  if (!text) return;
  addBubble(text, 'user');
  input.value = '';
  replyTo(text);
}
document.getElementById('send').addEventListener('click', send);
input.addEventListener('keydown', e => { if(e.key === 'Enter') send(); });
document.getElementById('speak').addEventListener('click', () => {
  voiceOn = !voiceOn;
  document.getElementById('speak').textContent = voiceOn ? '🔊 आवाज़ चालू' : '🔇 आवाज़ बंद';
});
document.getElementById('mic').addEventListener('click', () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { statusEl.textContent = 'इस browser में voice input उपलब्ध नहीं है।'; return; }
  const rec = new SR();
  rec.lang = 'hi-IN';
  rec.interimResults = false;
  rec.onstart = () => statusEl.textContent = 'सुन रहा हूँ… बोलिए';
  rec.onerror = () => statusEl.textContent = 'माइक अनुमति दें और फिर कोशिश करें।';
  rec.onend = () => statusEl.textContent = 'तैयार हूँ।';
  rec.onresult = e => { input.value = e.results[0][0].transcript; send(); };
  rec.start();
});