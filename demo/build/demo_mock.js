// CoverCircle demo: an in-memory stand-in for the real database. Sample data only; resets on reload.
(function () {
  const DO_NAME = 'Rajesh Sharma';
  const N = new Date(), B = new Date(N.getFullYear(), N.getMonth(), N.getDate());
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const day = n => iso(new Date(B.getFullYear(), B.getMonth(), B.getDate() + n));
  const p10 = v => String(v || '').replace(/\D/g, '').slice(-10);
  const S = window.__seed(B); window.__extras(S, B);
  const DATA = { members: [], clients: S.cl, acts: S.act, help: S.hp, bc: [], inbox: [], bcread: {}, settings: { doName: DO_NAME }, targets: null };
  DATA.members.push({ id: 'do', name: DO_NAME, role: 'do', phone: '9826000001', registered: true });
  S.advs.forEach((a, i) => DATA.members.push(Object.assign({}, a, { role: 'adv', phone: p10(a.phone), registered: i < 8 })));
  DATA.clients.forEach(c => { c.phone = p10(c.phone); });
  const first = (DATA.members[1] || {}).name || 'the team';
  DATA.bc = [
    { id: 'b1', date: day(-4), time: '18:40', kind: 'meeting', title: 'Monthly team meeting', on: { date: day(2), time: '10:30' }, place: 'Branch office', link: '', text: 'Bring your list of open proposals. We will plan the rest of the month together.' },
    { id: 'b2', date: day(-2), time: '11:05', kind: 'meeting', title: 'Zoom training: explaining ULIPs simply', on: { date: day(1), time: '16:00' }, place: '', link: 'https://zoom.us/j/1234567890', text: '45 minutes. Keep a notebook ready. Sample link for the demo.' },
    { id: 'b3', date: day(-1), time: '20:10', kind: 'wish', text: 'Well done, ' + first + '! Three policies closed this month. The whole team is proud of you.\n– ' + DO_NAME },
    { id: 'b4', date: day(0), time: '09:00', kind: 'text', text: 'Good morning, team. Many premiums are due this week. Please call every client whose premium is due before Friday.\n– ' + DO_NAME }];
  DATA.members.slice(1, 8).forEach((m, i) => { DATA.bcread[m.id] = { b1: true, b2: i < 6, b3: i < 4, b4: i < 2 }; });
  const mk = m => ({ uid: 'u' + m.id, circle: 'demo', member: m.id, role: m.role, phone: m.phone });
  let session = mk(DATA.members[0]), cb = null; const L = new Set();
  const card = c => { const o = Object.assign({}, c); ['name', 'phone', 'dob', 'spouse', 'kids', 'anniv', 'photos'].forEach(x => delete o[x]); o.pols = (c.pols || []).map(p => { const q = Object.assign({}, p); delete q.no; return q; }); return o; };
  const isDO = () => session && session.role === 'do';
  const cp = x => JSON.parse(JSON.stringify(x));
  function emit() {
    if (!cb || !session) return;
    const m = session.member;
    cb('circle', { id: 'demo', name: 'Team ' + DO_NAME.split(' ')[0], settings: DATA.settings, targets: DATA.targets || undefined, accessUntil: 1798741800000, accessMode: 'open', plan: 'trial' });
    cb('user', { phone: session.phone, email: 'demo@example.com', mk: false });
    cb('bc', cp(DATA.bc));
    if (isDO()) { cb('advs', cp(DATA.members)); cb('cl', cp(DATA.clients.map(card))); cb('act', cp(DATA.acts)); cb('hp', cp(DATA.help)); cb('bcread', Object.entries(DATA.bcread).map(([id, ids]) => ({ id, ids }))); cb('inbox', cp(DATA.inbox.filter(n => n.to === 'do'))); }
    else { cb('me', cp(DATA.members.find(x => x.id === m))); cb('cl', cp(DATA.clients.filter(c => c.adv === m))); cb('act', cp(DATA.acts.filter(a => a.adv === m))); cb('hp', cp(DATA.help.filter(h => h.adv === m))); cb('bcread', { id: m, ids: DATA.bcread[m] || {} }); cb('inbox', cp(DATA.inbox.filter(n => n.to === m))); }
  }
  const up = (arr, o) => { const i = arr.findIndex(x => x.id === o.id); if (i < 0) arr.push(o); else arr[i] = o; };
  const find = id => { const d = String(id || '').replace(/\D/g, ''), c = String(id || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return DATA.members.find(x => !x.left && ((d.length >= 10 && x.phone === d.slice(-10)) || (x.code && String(x.code).toUpperCase().replace(/[^A-Z0-9]/g, '') === c))); };
  const setS = s => { session = s; L.forEach(f => f(session)); sync(); };
  window.CC = {
    friendly: e => (e && e.message) || 'Something went wrong.',
    get session() { return session; },
    onSession(f) { L.add(f); f(session); },
    async lookup(id) { const mm = find(id); return mm ? { found: true, registered: !!mm.registered, masked: '+91 ' + mm.phone.slice(0, 2) + 'xxx xx' + mm.phone.slice(-3), login: mm.id } : { found: false }; },
    async login(memberId) { const mm = DATA.members.find(x => x.id === memberId); if (!mm) throw { message: 'This number or code is not in any team.' }; setS(mk(mm)); },
    async loginId(id) { const mm = find(id); if (!mm) throw { message: 'This number or code is not in any team. Check it, or ask your Development Officer to add you first.' }; setS(mk(mm)); },
    async sendSms() {}, async confirmSms() {}, async sendEmailOtp() { return { to: 'demo@example.com' }; }, async verifyEmailOtp() { return { ok: true }; },
    async finishSetup() { return { ok: true, login: session ? session.member : 'do' }; }, async changePassword() {},
    async logout() { setS(null); },
    start(f) { cb = f; setTimeout(emit, 30); },
    async put(coll, o) {
      o = cp(o);
      if (coll === 'cl') { if (isDO() && !o.lead) return; up(DATA.clients, o); }
      else if (coll === 'act') { if (isDO() && o.kind !== 'event') throw { code: 'permission-denied' }; up(DATA.acts, o); }
      else if (coll === 'hp') up(DATA.help, o);
      else if (coll === 'advs') up(DATA.members, Object.assign(DATA.members.find(x => x.id === o.id) || { registered: false }, o, { role: o.role || 'adv' }));
      else if (coll === 'bc') up(DATA.bc, o);
      else if (coll === 'inbox') DATA.inbox.push(o);
      setTimeout(emit, 20);
    },
    async del(coll, id) { if (coll === 'bc') DATA.bc = DATA.bc.filter(b => b.id !== id); if (coll === 'cl') DATA.clients = DATA.clients.filter(c => c.id !== id); if (coll === 'act') DATA.acts = DATA.acts.filter(a => a.id !== id); setTimeout(emit, 20); },
    async markRead(ids) { if (!session) return; const o = DATA.bcread[session.member] = DATA.bcread[session.member] || {}; ids.forEach(i => o[i] = true); },
    async inboxRead(ids) { (ids || []).forEach(i => { const n = DATA.inbox.find(x => x.id === i); if (n) n.read = true; }); },
    async setTargets(t) { DATA.targets = cp(t); }, async setSettings(o) { DATA.settings = cp(o); }, async setUser() {}
  };
  // the demo switch: look at the app as the DO or as any advisor
  const sel = document.getElementById('demowho');
  function sync() {
    if (!sel) return;
    const cur = session ? session.member : '';
    sel.textContent = '';
    DATA.members.filter(m => !m.left).forEach(m => { const o = document.createElement('option'); o.value = m.id; o.textContent = (m.role === 'do' ? 'Development Officer: ' : 'Advisor: ') + m.name; if (m.id === cur) o.selected = true; sel.appendChild(o); });
    if (!cur) { const o = document.createElement('option'); o.value = ''; o.textContent = 'Logged out'; o.selected = true; sel.prepend(o); }
  }
  if (sel) sel.addEventListener('change', () => { const mm = DATA.members.find(x => x.id === sel.value); if (!mm) return; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; } if (session) setS(null); setTimeout(() => setS(mk(mm)), 60); });
  sync();
  // sample phone numbers are made up, so the demo never opens WhatsApp, a call or an SMS to them
  document.addEventListener('click', e => {
    const l = e.target.closest && e.target.closest('a[href^="https://wa.me/"],a[href^="tel:"],a[href^="sms:"]');
    if (!l || l.href.indexOf('919203388184') >= 0) return;
    e.preventDefault(); e.stopPropagation();
    const t = document.getElementById('toast'); if (!t) return;
    t.textContent = 'Demo: nothing is sent. In the real app this opens WhatsApp or the phone with the message ready.'; t.hidden = false;
    clearTimeout(window.__dt); window.__dt = setTimeout(() => { t.hidden = true; }, 4500);
  }, true);
  window.dispatchEvent(new Event('cc-ready'));
})();
