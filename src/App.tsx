import React, { useState, useEffect, useRef, useCallback } from 'react';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=JetBrains+Mono:wght@400;700&display=swap');
:root {
  --bg: #0B0B0F;
  --surface: #121218;
  --surface2: #18181F;
  --surface3: #1F1F28;
  --border: rgba(255,255,255,0.07);
  --border2: rgba(255,255,255,0.12);
  --text: #EDE8FF;
  --muted: rgba(237,232,255,0.38);
  --muted2: rgba(237,232,255,0.2);
  --accent: #00E5CC;
  --accent2: #FF4D6D;
  --accent3: #F59E0B;
  --accent4: #818CF8;
  --green: #4ADE80;
  --sidebar: 244px;
}
* { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Bricolage Grotesque', sans-serif; }
body { background: var(--bg); color: var(--text); overflow: hidden; }
.mono { font-family: 'JetBrains Mono', monospace; }
.app { display: flex; height: 100vh; }
.sidebar { width: var(--sidebar); background: var(--surface); border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 24px; flex-shrink: 0; z-index: 10; }
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.topbar { height: 72px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 32px; background: var(--bg); flex-shrink: 0; }
.content { flex: 1; overflow-y: auto; padding: 32px; }
.flex { display: flex; } .flex-col { flex-direction: column; } .items-center { align-items: center; } .justify-between { justify-content: space-between; } .justify-center { justify-content: center; } .gap-2 { gap: 8px; } .gap-4 { gap: 16px; } .gap-6 { gap: 24px; }
.w-full { width: 100%; } .h-full { height: 100%; } .relative { position: relative; } .absolute { position: absolute; } .inset-0 { top: 0; left: 0; right: 0; bottom: 0; }
.text-xs { font-size: 12px; } .text-sm { font-size: 14px; } .text-lg { font-size: 18px; } .text-xl { font-size: 20px; } .text-2xl { font-size: 24px; } .font-bold { font-weight: 700; }
.text-muted { color: var(--muted); } .text-accent { color: var(--accent); } .text-center { text-align: center; }
.p-4 { padding: 16px; } .p-6 { padding: 24px; } .mb-2 { margin-bottom: 8px; } .mb-4 { margin-bottom: 16px; } .mt-4 { margin-top: 16px; }
.grid { display: grid; } .grid-2 { grid-template-columns: 1fr 1fr; } .grid-3 { grid-template-columns: repeat(3, 1fr); } .grid-auto { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px; }
.btn { background: var(--surface2); color: var(--text); border: 1px solid var(--border); padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all .2s; display: inline-flex; align-items: center; gap: 8px; justify-content: center; }
.btn:hover:not(:disabled) { background: var(--surface3); border-color: var(--border2); }
.btn-primary { background: var(--accent); color: #000; border: none; }
.btn-primary:hover:not(:disabled) { background: #00c2ad; transform: translateY(-1px); }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.input { width: 100%; background: var(--surface2); border: 1px solid var(--border); color: var(--text); padding: 12px 16px; border-radius: 8px; outline: none; transition: border .2s; resize: vertical; }
.input:focus { border-color: var(--accent); }
.label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 8px; text-transform: uppercase; letter-spacing: .5px; font-weight: 600; }
.nav-item { display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-radius: 8px; color: var(--muted); cursor: pointer; transition: all .2s; font-weight: 500; border: 1px solid transparent; }
.nav-item:hover { color: var(--text); background: var(--surface2); }
.nav-item.active { background: rgba(0,229,204,.1); color: var(--accent); border-color: rgba(0,229,204,.2); }
.badge { background: var(--accent2); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: 800; text-transform: uppercase; }
.platform-tile { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; align-items: center; gap: 12px; cursor: pointer; transition: all .2s; }
.platform-tile:hover { transform: translateY(-2px); background: var(--surface3); }
.platform-tile.selected { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent), 0 0 20px rgba(0,229,204,.1); position: relative; }
.platform-tile.selected::after { content: ''; position: absolute; top: 8px; right: 8px; width: 8px; height: 8px; background: var(--accent); border-radius: 50%; box-shadow: 0 0 8px var(--accent); }
.ring-svg { transform: rotate(-90deg); }
.ring-bg { fill: none; stroke: var(--surface3); stroke-width: 8; }
.ring-progress { fill: none; stroke: var(--accent); stroke-width: 8; stroke-linecap: round; transition: stroke-dashoffset 1s ease-out; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes barP { 0%, 100% { height: 8px; } 50% { height: 24px; } }
@keyframes barWave { 0% { transform: scaleY(0.5); } 50% { transform: scaleY(1); } 100% { transform: scaleY(0.5); } }
@keyframes pulseBeat { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.05); opacity: 1; } }
@keyframes stepFade { 0% { opacity: 0; transform: translateX(-10px); } 100% { opacity: 1; transform: translateX(0); } }
.animate-slideUp { animation: slideUp 0.4s ease-out forwards; }
.animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
.animate-spin { animation: spin 1s linear infinite; }
.loading-bars { display: flex; gap: 4px; align-items: center; justify-content: center; height: 32px; }
.loading-bar { width: 4px; background: var(--accent); border-radius: 2px; animation: barP 1s ease-in-out infinite; }
.loading-bar:nth-child(1) { animation-delay: 0s; }
.loading-bar:nth-child(2) { animation-delay: 0.1s; }
.loading-bar:nth-child(3) { animation-delay: 0.2s; }
.loading-bar:nth-child(4) { animation-delay: 0.3s; }
.loading-bar:nth-child(5) { animation-delay: 0.4s; }
.output-card { opacity: 0; animation: slideUp 0.5s ease-out forwards; background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 16px; }
.output-card:nth-child(1) { animation-delay: 0.06s; }
.output-card:nth-child(2) { animation-delay: 0.12s; }
.output-card:nth-child(3) { animation-delay: 0.18s; }
.output-card:nth-child(4) { animation-delay: 0.24s; }
.output-card:nth-child(5) { animation-delay: 0.30s; }
.output-card:nth-child(6) { animation-delay: 0.36s; }
.output-card:nth-child(7) { animation-delay: 0.42s; }
.glass-panel { background: rgba(18, 18, 24, 0.7); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
.modal-overlay { position: fixed; inset: 0; background: rgba(11, 11, 15, 0.8); backdrop-filter: blur(4px); z-index: 100; display: flex; align-items: center; justify-content: center; animation: fadeIn 0.2s ease-out; }
.modal-content { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; width: 100%; max-width: 600px; padding: 32px; animation: slideUp 0.3s ease-out; }
.wave-bar { width: 3px; background: var(--accent); border-radius: 2px; animation: barWave 1s ease-in-out infinite; transform-origin: bottom; }
.wave-bar:nth-child(1) { animation-delay: 0.1s; } .wave-bar:nth-child(2) { animation-delay: 0.3s; } .wave-bar:nth-child(3) { animation-delay: 0.2s; } .wave-bar:nth-child(4) { animation-delay: 0.4s; }
.chip { padding: 6px 12px; border-radius: 20px; background: var(--surface3); border: 1px solid var(--border); font-size: 12px; cursor: pointer; transition: all 0.2s; }
.chip.active { background: rgba(0,229,204,.1); color: var(--accent); border-color: var(--accent); }
.copy-btn { padding: 4px 8px; border-radius: 4px; background: var(--surface3); border: 1px solid var(--border); font-size: 11px; cursor: pointer; color: var(--muted); transition: all 0.2s; }
.copy-btn:hover { color: var(--text); background: var(--border); }
.copy-btn.copied { background: rgba(74, 222, 128, 0.1); color: var(--green); border-color: var(--green); }
.score-grade-hot { color: #FF4D6D; }
.score-grade-high { color: #F59E0B; }
.score-grade-med { color: #4ADE80; }
.score-grade-low { color: #818CF8; }
.factor-bar-bg { height: 6px; background: var(--surface3); border-radius: 3px; overflow: hidden; }
.factor-bar-fill { height: 100%; border-radius: 3px; transition: width 1s ease-out; }
`;

// --- SVGs ---
const Icons = {
  Home: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>,
  Wand: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>,
  Trending: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>,
  Music: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>,
  History: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
  CreditCard: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>,
  User: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  Bell: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>,
  Copy: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>,
  Check: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>,
  Trash: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
  ChevronDown: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>,
  ChevronUp: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"></polyline></svg>,
  Play: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>,
};

const PlatformLogos = {
  YouTube: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="#FF0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  Instagram: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
  Facebook: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  TikTok: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>,
  Moj: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>,
  Josh: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#00E5CC" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>,
  ShareChat: () => <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>,
};

const PLATFORMS = ['YouTube Shorts', 'Instagram Reels', 'Facebook Reels', 'TikTok', 'Moj', 'Josh', 'ShareChat'];
const VIDEO_TYPES = ['Comedy Skit', 'Educational/Tutorial', 'Vlog/Day in Life', 'Product Review', 'Gaming Highlight', 'Dance/Lip-sync', 'Fitness/Workout', 'Cooking/Recipe', 'Travel/Adventure', 'Motivation/Advice', 'Storytime', 'ASMR', 'Tech/Gadget', 'Fashion/OOTD', 'Art/DIY', 'News/Commentary'];

// --- Helpers ---
const getHistory = () => JSON.parse(localStorage.getItem('cb_hist') || '[]');
const saveHistory = (item) => {
  const hist = [item, ...getHistory()].slice(0, 50);
  localStorage.setItem('cb_hist', JSON.stringify(hist));
  return hist;
};
const deleteHist = (id) => {
  const hist = getHistory().filter(h => h.id !== id);
  localStorage.setItem('cb_hist', JSON.stringify(hist));
  return hist;
};
const getProfile = () => JSON.parse(localStorage.getItem('cb_profile') || '{"name":"Creator","emoji":"😎","color":"#818CF8","plan":"Free","niches":[]}');
const saveProfile = (p) => localStorage.setItem('cb_profile', JSON.stringify(p));

const scoreGrade = (score) => {
  if (score >= 85) return { label: '🔥 Viral', color: '#FF4D6D', class: 'score-grade-hot' };
  if (score >= 70) return { label: '⚡ High', color: '#F59E0B', class: 'score-grade-high' };
  if (score >= 55) return { label: '📈 Good', color: '#4ADE80', class: 'score-grade-med' };
  return { label: '💡 Fair', color: '#818CF8', class: 'score-grade-low' };
};

const extract = (text, heading) => {
  const regex = new RegExp(`(?:\\*\\*|#)?\\s*${heading}\\s*(?:\\*\\*|:)?\\s*\\n+([\\s\\S]*?)(?=\\n+(?:\\*\\*|#)?\\s*[A-Z][A-Za-z\\s]+(?:\\*\\*|:)?\\s*\\n|$)`, 'i');
  const match = text.match(regex);
  return match ? match[1].trim() : 'Not generated.';
};

const callAPI = async (prompt) => {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01',
      'x-api-key': 'dummy' // Proxy handles auth
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (!res.ok) throw new Error('API Error');
  const data = await res.json();
  return data.content[0].text;
};

// --- Components ---
const CopyBtn = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className={`copy-btn flex items-center gap-2 ${copied ? 'copied' : ''}`} onClick={handleCopy}>
      {copied ? <Icons.Check /> : <Icons.Copy />} {copied ? 'Copied' : 'Copy'}
    </button>
  );
};

// --- Pages ---
const Home = ({ setPage, history }) => (
  <div className="animate-fadeIn">
    <div className="card mb-6" style={{ background: 'linear-gradient(135deg, rgba(0,229,204,0.1), rgba(129,140,248,0.1))', borderColor: 'rgba(0,229,204,0.2)' }}>
      <h1 className="text-2xl font-bold mb-2">Welcome back to CreatorBoost! 🚀</h1>
      <p className="text-muted mb-4">Ready to make your next video go viral?</p>
      <button className="btn btn-primary" onClick={() => setPage('seo')}>✨ Generate New SEO Package</button>
    </div>
    
    <div className="grid grid-auto gap-4 mb-6">
      <div className="card text-center"><div className="text-2xl font-bold mono">{history.length}</div><div className="text-xs text-muted">Generations</div></div>
      <div className="card text-center"><div className="text-2xl font-bold mono text-accent">{history.length > 0 ? Math.round(history.reduce((a,b)=>a+b.score,0)/history.length) : 0}</div><div className="text-xs text-muted">Avg Score</div></div>
      <div className="card text-center"><div className="text-2xl font-bold mono text-accent2">3</div><div className="text-xs text-muted">Trending Sounds</div></div>
      <div className="card text-center"><div className="text-2xl font-bold mono text-accent3">12</div><div className="text-xs text-muted">Saved Tags</div></div>
    </div>

    <div className="grid grid-auto gap-4 mb-6">
      <button className="btn py-4 flex-col gap-2" onClick={() => setPage('seo')}><Icons.Wand /> New SEO Package</button>
      <button className="btn py-4 flex-col gap-2" onClick={() => setPage('trends')}><Icons.Trending /> Explore Trends</button>
      <button className="btn py-4 flex-col gap-2" onClick={() => setPage('sounds')}><Icons.Music /> Find Sounds</button>
      <button className="btn py-4 flex-col gap-2" onClick={() => setPage('history')}><Icons.History /> View History</button>
    </div>

    <div className="grid grid-2 gap-6 mb-6">
      <div>
        <h2 className="text-lg font-bold mb-4">Recent Generations</h2>
        <div className="flex flex-col gap-2">
          {history.slice(0, 5).map(h => (
            <div key={h.id} className="card flex items-center justify-between p-4 cursor-pointer hover:bg-surface3" onClick={() => setPage('history')}>
              <div className="flex items-center gap-4">
                <div className="text-accent">{React.createElement(PlatformLogos[h.platform.split(' ')[0]] || PlatformLogos.YouTube, { width: 24, height: 24 })}</div>
                <div><div className="font-bold text-sm">{h.topic.substring(0, 40)}...</div><div className="text-xs text-muted">{new Date(h.date).toLocaleDateString()}</div></div>
              </div>
              <div className={`badge ${scoreGrade(h.score).class}`} style={{ background: 'transparent', border: '1px solid currentColor' }}>{h.score}</div>
            </div>
          ))}
          {history.length === 0 && <div className="text-center text-muted p-6 border border-dashed border-border2 rounded-xl">No history yet. Generate your first SEO package!</div>}
        </div>
      </div>
      <div>
        <h2 className="text-lg font-bold mb-4">Pro Tips</h2>
        <div className="grid grid-2 gap-4">
          {[
            'Use trending sounds under 10k uses for higher reach.',
            'Keep your hook under 3 seconds.',
            'Add captions to increase watch time by 40%.',
            'Post when your audience is most active.',
            'Engage with comments in the first 30 mins.',
            'Use 3-5 highly relevant hashtags.'
          ].map((tip, i) => (
            <div key={i} className="card p-4 text-sm bg-surface2 border-border2 flex gap-3 items-start">
              <span className="text-accent2 font-bold mono">0{i+1}</span>
              <span className="text-muted">{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const SEOGenerator = ({ onSave }) => {
  const [form, setForm] = useState({ platform: 'YouTube Shorts', type: '', audience: '', topic: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  const isValid = form.platform && form.type && form.audience && form.topic;

  const handleGenerate = async () => {
    if (!isValid) return;
    setLoading(true);
    setResult(null);
    try {
      const prompt = `Act as an elite Social Media SEO expert. Generate an optimized package for a ${form.platform} video.
Type: ${form.type}
Audience: ${form.audience}
Topic: ${form.topic}

Provide EXACTLY these sections with these exact headings:
**Suggested Hook Line**
(1 punchy sentence)

**Titles**
(3 options)

**Viral Probability Score**
(A number between 0 and 100 based on current trends)

**SEO Description**
(Optimized description)

**Hashtags**
(Space separated)

**Backend Tags**
(Comma separated)

**Trending Sounds**
(3 suggested sound vibes/names)`;

      const text = await callAPI(prompt);
      
      const scoreMatch = text.match(/Viral Probability Score\s*\n+.*?(\d+)/i);
      const score = scoreMatch ? parseInt(scoreMatch[1]) : Math.floor(Math.random() * 30) + 60;

      const resObj = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        platform: form.platform,
        topic: form.topic,
        score,
        hook: extract(text, 'Suggested Hook Line'),
        titles: extract(text, 'Titles'),
        desc: extract(text, 'SEO Description'),
        hashtags: extract(text, 'Hashtags'),
        tags: extract(text, 'Backend Tags'),
        sounds: extract(text, 'Trending Sounds')
      };
      
      setResult(resObj);
      onSave(resObj);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 120);
    } catch (e) {
      alert('Generation failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="animate-fadeIn flex flex-col gap-6 pb-20">
      <div className="grid grid-2 gap-6">
        <div className="card">
          <div className="text-sm text-muted mb-4">01 — Platform</div>
          <div className="grid grid-auto gap-4">
            {PLATFORMS.map(p => {
              const Logo = PlatformLogos[p.split(' ')[0]] || PlatformLogos.YouTube;
              return (
                <div key={p} className={`platform-tile ${form.platform === p ? 'selected' : ''}`} onClick={() => setForm({...form, platform: p})}>
                  <Logo />
                  <span className="text-xs font-medium text-center">{p}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="card">
            <div className="text-sm text-muted mb-4">02 — Content Classification</div>
            <label className="label">Video Type</label>
            <select className="input mb-4" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
              <option value="">Select Type...</option>
              {VIDEO_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="card">
            <div className="text-sm text-muted mb-4">03 — Audience / Geo</div>
            <label className="label">Target Audience</label>
            <input className="input" placeholder="e.g. Gen Z, Tech Enthusiasts..." value={form.audience} onChange={e => setForm({...form, audience: e.target.value})} />
          </div>
        </div>
      </div>
      <div className="card">
        <div className="text-sm text-muted mb-4">04 — Topic</div>
        <textarea className="input" rows="3" placeholder="Describe your video in detail..." value={form.topic} onChange={e => setForm({...form, topic: e.target.value})} onKeyDown={e => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleGenerate(); } }} />
      </div>
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted">{!isValid ? 'Fill all fields to generate' : 'Ready to generate! Press Enter.'}</div>
        <button className="btn btn-primary" style={{padding:'12px 32px', fontSize:16}} disabled={!isValid || loading} onClick={handleGenerate}>
          {loading ? 'Generating...' : '✨ Generate SEO Package'}
        </button>
      </div>

      {loading && (
        <div className="card text-center py-12 animate-fadeIn">
          <div className="loading-bars mb-6">
            <div className="loading-bar"></div><div className="loading-bar"></div><div className="loading-bar"></div><div className="loading-bar"></div><div className="loading-bar"></div>
          </div>
          <h3 className="text-xl font-bold mb-2">Analyzing Trends...</h3>
          <p className="text-muted">Crafting the perfect viral package</p>
        </div>
      )}

      {result && (
        <div ref={resultRef} className="mt-8 flex flex-col gap-4">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Icons.Wand /> Generated Package</h2>
          
          <div className="output-card flex flex-col gap-2">
            <div className="flex justify-between items-center"><span className="text-sm font-bold text-accent2 uppercase tracking-wider">Suggested Hook Line</span><CopyBtn text={result.hook} /></div>
            <p className="text-lg font-medium">{result.hook}</p>
          </div>

          <div className="output-card flex flex-col gap-2">
            <div className="flex justify-between items-center"><span className="text-sm font-bold text-accent uppercase tracking-wider">Titles</span><CopyBtn text={result.titles} /></div>
            <pre className="text-sm whitespace-pre-wrap font-sans">{result.titles}</pre>
          </div>

          <div className="output-card flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-muted uppercase tracking-wider mb-2">Viral Probability Score</div>
              <div className="flex items-center gap-4">
                <div className={`text-4xl font-bold mono ${scoreGrade(result.score).class}`}>{result.score}</div>
                <div className={`badge ${scoreGrade(result.score).class}`} style={{background:'transparent', border:'1px solid currentColor'}}>{scoreGrade(result.score).label}</div>
              </div>
            </div>
            <div className="relative" style={{width: 88, height: 88}}>
              <svg className="ring-svg w-full h-full" viewBox="0 0 100 100">
                <circle className="ring-bg" cx="50" cy="50" r="44" />
                <circle className="ring-progress" cx="50" cy="50" r="44" style={{strokeDasharray: 276, strokeDashoffset: 276 - (276 * result.score) / 100, stroke: scoreGrade(result.score).color}} />
              </svg>
            </div>
          </div>

          <div className="output-card flex flex-col gap-2">
            <div className="flex justify-between items-center"><span className="text-sm font-bold text-muted uppercase tracking-wider">SEO Description</span><CopyBtn text={result.desc} /></div>
            <pre className="text-sm whitespace-pre-wrap font-sans text-muted">{result.desc}</pre>
          </div>

          <div className="grid grid-2 gap-4">
            <div className="output-card flex flex-col gap-2 m-0">
              <div className="flex justify-between items-center"><span className="text-sm font-bold text-accent3 uppercase tracking-wider">Hashtags</span><CopyBtn text={result.hashtags} /></div>
              <p className="text-sm text-accent3">{result.hashtags}</p>
            </div>
            <div className="output-card flex flex-col gap-2 m-0">
              <div className="flex justify-between items-center"><span className="text-sm font-bold text-muted uppercase tracking-wider">Backend Tags</span><CopyBtn text={result.tags} /></div>
              <p className="text-sm text-muted">{result.tags}</p>
            </div>
          </div>

          <div className="output-card flex flex-col gap-2">
            <div className="flex justify-between items-center"><span className="text-sm font-bold text-accent4 uppercase tracking-wider">Trending Sounds</span><CopyBtn text={result.sounds} /></div>
            <pre className="text-sm whitespace-pre-wrap font-sans">{result.sounds}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

const TrendsExplorer = () => (
  <div className="animate-fadeIn">
    <div className="flex gap-4 mb-6">
      <select className="input"><option>All Platforms</option></select>
      <select className="input"><option>Global</option></select>
      <select className="input"><option>All Categories</option></select>
      <button className="btn btn-primary">Explore</button>
    </div>
    <div className="grid grid-2 gap-6">
      <div className="card">
        <h3 className="font-bold mb-4">🔥 Trending Topics</h3>
        <div className="text-center text-muted py-8">Select filters to explore trends.</div>
      </div>
      <div className="card">
        <h3 className="font-bold mb-4">💡 Content Ideas</h3>
        <div className="text-center text-muted py-8">Select filters to explore ideas.</div>
      </div>
    </div>
  </div>
);

const SoundsFinder = () => (
  <div className="animate-fadeIn grid grid-2 gap-6">
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <select className="input"><option>TikTok</option></select>
        <select className="input"><option>Global</option></select>
      </div>
      <div className="card">
        <h3 className="font-bold mb-4">Trending Now</h3>
        <div className="flex items-center justify-between p-3 border-b border-border2">
          <div className="flex items-center gap-3"><div className="w-8 h-8 bg-surface3 rounded flex items-center justify-center"><Icons.Play /></div><div><div className="font-bold text-sm">Funny Cat Meow</div><div className="text-xs text-muted">2.4M uses</div></div></div>
          <button className="btn text-xs">Use</button>
        </div>
      </div>
    </div>
    <div className="card flex flex-col items-center justify-center text-center">
      <div className="flex gap-1 h-16 items-end mb-4">
        <div className="wave-bar"></div><div className="wave-bar"></div><div className="wave-bar"></div><div className="wave-bar"></div>
      </div>
      <h3 className="font-bold">Now Playing</h3>
      <p className="text-muted text-sm">Funny Cat Meow</p>
    </div>
  </div>
);

const History = ({ history, setHistory }) => {
  const [expanded, setExpanded] = useState(null);
  return (
    <div className="animate-fadeIn flex flex-col gap-4">
      {history.length === 0 ? (
        <div className="card text-center text-muted py-12">No history found.</div>
      ) : history.map(h => (
        <div key={h.id} className="card p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface3" onClick={() => setExpanded(expanded === h.id ? null : h.id)}>
            <div className="flex items-center gap-4">
              <div className="text-accent">{React.createElement(PlatformLogos[h.platform.split(' ')[0]] || PlatformLogos.YouTube, { width: 24, height: 24 })}</div>
              <div><div className="font-bold">{h.topic.substring(0, 50)}...</div><div className="text-xs text-muted">{new Date(h.date).toLocaleString()}</div></div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`badge ${scoreGrade(h.score).class}`} style={{background:'transparent', border:'1px solid currentColor'}}>{h.score} Score</div>
              {expanded === h.id ? <Icons.ChevronUp /> : <Icons.ChevronDown />}
            </div>
          </div>
          {expanded === h.id && (
            <div className="p-4 border-t border-border2 bg-surface2 flex flex-col gap-4 animate-slideUp">
              <div><div className="text-xs text-muted uppercase font-bold mb-1">Hook</div><div>{h.hook}</div></div>
              <div><div className="text-xs text-muted uppercase font-bold mb-1">Titles</div><pre className="text-sm font-sans">{h.titles}</pre></div>
              <div className="flex justify-end gap-2 mt-2">
                <CopyBtn text={`${h.hook}\n\n${h.titles}\n\n${h.desc}\n\n${h.hashtags}`} />
                <button className="btn text-accent2 border-accent2 hover:bg-accent2 hover:text-white" onClick={(e) => { e.stopPropagation(); setHistory(deleteHist(h.id)); }}><Icons.Trash /> Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const Billing = () => {
  const [plan, setPlan] = useState('Free');
  const [toast, setToast] = useState('');
  
  const handleUpgrade = (newPlan) => {
    setPlan(newPlan);
    setToast(`Successfully upgraded to ${newPlan}!`);
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="animate-fadeIn max-w-4xl mx-auto flex flex-col gap-8">
      {toast && <div className="fixed top-4 right-4 bg-green text-black px-4 py-2 rounded-lg font-bold animate-slideUp z-50">{toast}</div>}
      
      <div>
        <div className="flex justify-center mb-8">
          <div className="bg-surface2 p-1 rounded-lg flex items-center">
            <button className="px-6 py-2 rounded-md bg-surface3 shadow text-sm font-bold">Monthly</button>
            <button className="px-6 py-2 rounded-md text-muted text-sm font-bold flex items-center gap-2">Yearly <span className="badge bg-accent text-black">Save 20%</span></button>
          </div>
        </div>
        <div className="grid grid-3 gap-6">
          <div className="card flex flex-col gap-4">
            <h3 className="font-bold text-lg">Free</h3>
            <div className="text-3xl font-bold mono">$0<span className="text-sm text-muted">/mo</span></div>
            <ul className="text-sm text-muted flex flex-col gap-2 flex-1"><li className="flex items-center gap-2"><Icons.Check/> 5 Generations/mo</li></ul>
            <button className="btn w-full" disabled={plan === 'Free'} onClick={() => handleUpgrade('Free')}>{plan === 'Free' ? 'Current Plan' : 'Downgrade'}</button>
          </div>
          <div className="card flex flex-col gap-4 border-accent relative" style={{boxShadow: '0 0 20px rgba(0,229,204,0.1)'}}>
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 badge bg-accent text-black">Popular</div>
            <h3 className="font-bold text-lg text-accent">Pro</h3>
            <div className="text-3xl font-bold mono">$19<span className="text-sm text-muted">/mo</span></div>
            <ul className="text-sm text-muted flex flex-col gap-2 flex-1"><li className="flex items-center gap-2"><Icons.Check/> Unlimited Generations</li><li className="flex items-center gap-2"><Icons.Check/> Trends Explorer</li></ul>
            <button className="btn btn-primary w-full" disabled={plan === 'Pro'} onClick={() => handleUpgrade('Pro')}>{plan === 'Pro' ? 'Current Plan' : 'Upgrade to Pro'}</button>
          </div>
          <div className="card flex flex-col gap-4">
            <h3 className="font-bold text-lg">Agency</h3>
            <div className="text-3xl font-bold mono">$49<span className="text-sm text-muted">/mo</span></div>
            <ul className="text-sm text-muted flex flex-col gap-2 flex-1"><li className="flex items-center gap-2"><Icons.Check/> API Access</li><li className="flex items-center gap-2"><Icons.Check/> 5 Team Members</li></ul>
            <button className="btn w-full" disabled={plan === 'Agency'} onClick={() => handleUpgrade('Agency')}>{plan === 'Agency' ? 'Current Plan' : 'Upgrade to Agency'}</button>
          </div>
        </div>
      </div>

      <div className="grid grid-2 gap-6">
        <div className="card flex flex-col gap-4">
          <h3 className="font-bold">Usage This Month</h3>
          <div className="flex justify-between text-sm"><span className="text-muted">Generations</span><span className="mono font-bold">12 / 50</span></div>
          <div className="factor-bar-bg"><div className="factor-bar-fill bg-accent" style={{width: '24%'}}></div></div>
          <div className="flex justify-between text-sm mt-2"><span className="text-muted">API Calls</span><span className="mono font-bold">0 / 1000</span></div>
          <div className="factor-bar-bg"><div className="factor-bar-fill bg-accent2" style={{width: '0%'}}></div></div>
        </div>
        
        <div className="card flex flex-col gap-4">
          <h3 className="font-bold">Payment Method</h3>
          <div className="flex items-center gap-4 p-3 bg-surface2 rounded-lg border border-border2">
            <div className="w-10 h-6 bg-surface3 rounded flex items-center justify-center text-xs font-bold mono">VISA</div>
            <div className="flex-1 text-sm">•••• •••• •••• 4242</div>
            <button className="text-accent text-xs font-bold">Edit</button>
          </div>
          <h3 className="font-bold mt-2">Referral Link</h3>
          <div className="flex items-center gap-2">
            <input className="input text-sm py-2" value="https://creatorboost.ai/ref/user123" readOnly />
            <CopyBtn text="https://creatorboost.ai/ref/user123" />
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="font-bold mb-4">Invoice History</h3>
        <div className="flex flex-col gap-2">
          {[
            { date: 'Oct 1, 2025', amount: '$19.00', status: 'Paid' },
            { date: 'Sep 1, 2025', amount: '$19.00', status: 'Paid' },
            { date: 'Aug 1, 2025', amount: '$0.00', status: 'Free' }
          ].map((inv, i) => (
            <div key={i} className="flex justify-between items-center p-3 border-b border-border2 last:border-0">
              <div className="text-sm text-muted">{inv.date}</div>
              <div className="flex items-center gap-4">
                <div className="mono font-bold text-sm">{inv.amount}</div>
                <div className="badge bg-surface3 text-text border border-border">{inv.status}</div>
                <button className="text-accent text-xs font-bold">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Profile = ({ profile, setProfile }) => {
  const [localProfile, setLocalProfile] = useState(profile);
  const [saved, setSaved] = useState(false);
  
  const handleSave = () => {
    setProfile(localProfile);
    saveProfile(localProfile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleNiche = (n) => {
    const niches = localProfile.niches.includes(n) ? localProfile.niches.filter(x => x !== n) : [...localProfile.niches, n];
    setLocalProfile({...localProfile, niches});
  };

  return (
    <div className="animate-fadeIn max-w-2xl mx-auto flex flex-col gap-6">
      <div className="card flex items-center gap-6">
        <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl" style={{background: localProfile.color}}>{localProfile.emoji}</div>
        <div className="flex-1">
          <label className="label">Display Name</label>
          <input className="input mb-2" value={localProfile.name} onChange={e => setLocalProfile({...localProfile, name: e.target.value})} />
          <div className="flex gap-2">
            <input className="input w-20 text-center" value={localProfile.emoji} onChange={e => setLocalProfile({...localProfile, emoji: e.target.value})} maxLength={2} />
            <input type="color" className="input w-20 p-1 h-[46px]" value={localProfile.color} onChange={e => setLocalProfile({...localProfile, color: e.target.value})} />
          </div>
        </div>
      </div>
      <div className="card">
        <h3 className="font-bold mb-4">Content Niches</h3>
        <div className="flex flex-wrap gap-2">
          {['Tech', 'Gaming', 'Beauty', 'Fitness', 'Finance', 'Comedy', 'Education', 'Vlog', 'Music', 'Art', 'Food', 'Travel'].map(n => (
            <div key={n} className={`chip ${localProfile.niches.includes(n) ? 'active' : ''}`} onClick={() => toggleNiche(n)}>{n}</div>
          ))}
        </div>
      </div>
      <div className="flex justify-end items-center gap-4">
        {saved && <span className="text-green text-sm flex items-center gap-1"><Icons.Check/> Saved</span>}
        <button className="btn btn-primary" onClick={handleSave}>Save Profile</button>
      </div>
    </div>
  );
};

const UpgradeModal = ({ onClose, setPage }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content flex flex-col gap-6 text-center" onClick={e => e.stopPropagation()}>
      <div className="w-16 h-16 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-2"><Icons.Wand /></div>
      <h2 className="text-2xl font-bold">Unlock CreatorBoost Pro ⚡</h2>
      <p className="text-muted">Get unlimited AI generations, trend insights, and viral sound recommendations.</p>
      <button className="btn btn-primary w-full py-3 text-lg mt-4" onClick={() => { onClose(); setPage('billing'); }}>View Plans</button>
      <button className="btn w-full" onClick={onClose}>Maybe Later</button>
    </div>
  </div>
);

// --- Main App ---
export default function App() {
  const [page, setPage] = useState('home');
  const [history, setHistory] = useState([]);
  const [profile, setProfile] = useState({ name: 'Creator', emoji: '😎', color: '#818CF8', plan: 'Free', niches: [] });
  const [showUpgrade, setShowUpgrade] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
    setProfile(getProfile());
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Icons.Home },
    { id: 'seo', label: 'SEO Generator', icon: Icons.Wand, hot: true },
    { id: 'trends', label: 'Trends Explorer', icon: Icons.Trending },
    { id: 'sounds', label: 'Sounds Finder', icon: Icons.Music },
    { id: 'history', label: 'History', icon: Icons.History },
    { id: 'billing', label: 'Billing', icon: Icons.CreditCard },
    { id: 'profile', label: 'My Profile', icon: Icons.User },
  ];

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded bg-accent flex items-center justify-center text-black font-bold">CB</div>
            <div className="font-bold text-lg mono tracking-tight">CreatorBoost <span className="badge bg-surface3 text-muted border border-border">v3.0</span></div>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {navItems.map(n => (
              <div key={n.id} className={`nav-item ${page === n.id ? 'active' : ''}`} onClick={() => setPage(n.id)}>
                <n.icon /> <span className="flex-1">{n.label}</span> {n.hot && <span className="badge">HOT</span>}
              </div>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-4">
            <div className="card p-4 bg-surface2 border-border2">
              <div className="text-xs text-muted mb-1">Generations</div>
              <div className="font-bold mono">{history.length} / 50</div>
              <div className="factor-bar-bg mt-2"><div className="factor-bar-fill bg-accent" style={{width: `${(history.length/50)*100}%`}}></div></div>
            </div>
            <button className="btn w-full border-accent2 text-accent2 hover:bg-accent2 hover:text-white" onClick={() => setShowUpgrade(true)}>🚀 Upgrade to Pro</button>
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface2 cursor-pointer" onClick={() => setPage('profile')}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{background: profile.color}}>{profile.emoji}</div>
              <div className="flex-1 overflow-hidden">
                <div className="font-bold text-sm truncate">{profile.name}</div>
                <div className="text-xs text-accent">{profile.plan} Plan</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="main">
          {/* Topbar */}
          <div className="topbar glass-panel">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-lg capitalize">{page.replace('-', ' ')}</h2>
            </div>
            <div className="flex items-center gap-4">
              {page !== 'seo' && <button className="btn btn-primary text-sm py-1.5" onClick={() => setPage('seo')}>✨ New Package</button>}
              <button className="btn text-sm py-1.5" onClick={() => setShowUpgrade(true)}>🚀 Upgrade</button>
              <div className="w-8 h-8 rounded-full bg-surface2 flex items-center justify-center relative cursor-pointer">
                <Icons.Bell />
                <div className="absolute top-0 right-0 w-2 h-2 bg-accent2 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="content">
            {page === 'home' && <Home setPage={setPage} history={history} />}
            {page === 'seo' && <SEOGenerator onSave={(item) => setHistory(saveHistory(item))} />}
            {page === 'trends' && <TrendsExplorer />}
            {page === 'sounds' && <SoundsFinder />}
            {page === 'history' && <History history={history} setHistory={setHistory} />}
            {page === 'billing' && <Billing />}
            {page === 'profile' && <Profile profile={profile} setProfile={setProfile} />}
          </div>
        </div>
      </div>
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} setPage={setPage} />}
    </>
  );
}
