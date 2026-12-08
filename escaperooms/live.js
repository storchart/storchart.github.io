// =====================================================================
// Live sessie voor de escape rooms van storchart.github.io
// - teams loggen in met teamnaam + lescode en wachten tot de docent start
// - gezamenlijke klok (servertijd), afsluiten als de tijd op is
// - groot eindscherm met eindscore en bemoedigende woorden
// Gebruik in een escape room:
//   <script>window.ER_ROOM='lab-lockdown'</script>
//   <script type="module" src="live.js"></script>
// De escape room levert window.__ER() (stand) en window.__ERC (besturing).
// =====================================================================
const ROOM = window.ER_ROOM;
const PREVIEW = new URLSearchParams(location.search).has('docent');   // docent-bekijkmodus: geen sessie, niets versturen
window.__LIVE_PENDING = !PREVIEW;

const firebaseConfig = window.FIREBASE_CONFIG;
const V = window.FIREBASE_V;

// ---------- opmaak ----------
const css = document.createElement('style');
css.textContent = `
#lv-dot{position:fixed;left:10px;bottom:10px;z-index:9999;font:12px system-ui,sans-serif;padding:4px 9px;border-radius:99px;background:#555c;color:#fff;pointer-events:none}
.lv-ov *{box-sizing:border-box}
.lv-ov{position:fixed;inset:0;z-index:10001;display:none;align-items:center;justify-content:center;padding:20px;font-family:system-ui,sans-serif;color:#fff;text-align:center}
.lv-ov.on{display:flex}
#lv-wait{background:radial-gradient(ellipse at center,#1b2540 0%,#0a0f1d 75%)}
#lv-wait h2{color:#fff;font-size:clamp(26px,4vw,40px);margin:.2em 0}
#lv-wait p{color:#fff;font-size:clamp(16px,2.2vw,22px);opacity:.85;margin:.4em 0}
#lv-wait .lv-team{font-size:clamp(30px,5vw,54px);font-weight:800;color:#7ee2a8;margin:.2em 0 .5em}
.lv-spin{width:56px;height:56px;margin:22px auto;border:6px solid #ffffff22;border-top-color:#7ee2a8;border-radius:50%;animation:lvs 1s linear infinite}
@keyframes lvs{to{transform:rotate(360deg)}}
#lv-count{font-size:clamp(90px,18vw,200px);font-weight:900;color:#7ee2a8;line-height:1}
#lv-end{background:radial-gradient(ellipse at 50% 30%,#24325a 0%,#0a0f1d 70%);overflow:auto}
#lv-end .lv-box{max-width:760px;background:none;color:#fff;padding:0;border:0;box-shadow:none}
#lv-end .lv-big{font-size:clamp(34px,6vw,64px);font-weight:900;margin:.1em 0}
#lv-end .lv-team{font-size:clamp(20px,3vw,30px);opacity:.9;margin:.3em 0 1em}
#lv-end .lv-lbl{font-size:clamp(16px,2vw,20px);text-transform:uppercase;letter-spacing:.12em;opacity:.7}
#lv-end .lv-score{font-size:clamp(90px,17vw,190px);font-weight:900;line-height:1;color:#ffd75e;text-shadow:0 0 40px #ffd75e55;margin:.05em 0 .15em}
#lv-end .lv-words{font-size:clamp(20px,3vw,30px);font-weight:600;margin:.6em auto;max-width:680px;line-height:1.35}
#lv-end .lv-stats{font-size:clamp(15px,2vw,19px);opacity:.8;margin:1em 0}
#lv-end .lv-bord{font-size:clamp(16px,2vw,20px);margin-top:1.4em;color:#7ee2a8}
#lv-end .lv-new{margin-top:2.2em;background:transparent;border:1px solid #ffffff44;color:#ffffffaa;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}
`;
document.head.appendChild(css);

// ---------- introductiescherm: geplande tijd + paragrafen (uit gedeeld/onderdelen.js) ----------
(() => {
  const r = (window.ONDERDELEN?.escaperooms || []).find(x => x.id === ROOM);
  const box = document.querySelector('#ovStart .box');
  if (!r || !box || document.getElementById('lv-info')) return;
  const st = document.createElement('style');
  st.textContent = `#lv-info{margin:10px 0 14px;padding:10px 14px;border-radius:10px;border-left:4px solid var(--yel,#ffcf00);background:color-mix(in srgb,currentColor 7%,transparent);font-size:.95em;line-height:1.45}
#lv-info div{margin:2px 0}#lv-info b{font-weight:700}`;
  document.head.appendChild(st);
  const min = Math.round((r.duur || 0) / 60);
  const par = (r.paragrafen || []).join(' · ');
  const d = document.createElement('div');
  d.id = 'lv-info';
  d.innerHTML = (min ? `<div>⏱️ <b>Geplande tijd:</b> ${min} minuten</div>` : '') +
                (par ? `<div>📖 <b>Paragrafen:</b> ${par}</div>` : '');
  const h = box.querySelector('h2');
  h ? h.after(d) : box.prepend(d);
})();
const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
const dot = el('<div id="lv-dot">● verbinden…</div>');
const wait = el('<div class="lv-ov" id="lv-wait"><div><h2>✅ Ingelogd</h2><div class="lv-team" id="lv-wteam"></div><div id="lv-wbody"><div class="lv-spin"></div><p>Wachten tot de docent de escape room start…</p><p id="lv-wn"></p></div></div></div>');
const end = el('<div class="lv-ov" id="lv-end"><div class="lv-box"></div></div>');
document.body.append(dot, wait, end);
const st = (t, c) => { dot.textContent = t; dot.style.background = c; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const smsg = (t) => { const m = document.getElementById('smsg'); if (m) m.textContent = t; };

// ---------- bemoedigende woorden ----------
function words(s) {
  const r = s.total ? s.solved / s.total : 0;
  if (s.end) return 'Fantastisch: jullie zijn ontsnapt! Dat is echt een topprestatie. 🎉';
  if (r >= 0.75) return 'Zó dichtbij! Jullie hebben bijna alles opgelost. Heel knap gedaan!';
  if (r >= 0.5) return 'Mooi resultaat! Meer dan de helft gekraakt – daar mogen jullie trots op zijn.';
  if (r >= 0.25) return 'Goed gewerkt! Jullie hebben al een flink stuk opgelost. Volgende keer komen jullie nog verder!';
  return 'Elke opgeloste opdracht telt! Kijk goed mee bij de nabespreking, dan gaan jullie de volgende keer los.';
}
function showEnd() {
  const s = window.__ER();
  wait.classList.remove('on');
  end.querySelector('.lv-box').innerHTML = `
    <div class="lv-big">${s.end ? '🎉 Ontsnapt!' : '⏰ De tijd is om!'}</div>
    <div class="lv-team">Team <b>${esc(s.team)}</b></div>
    <div class="lv-lbl">Eindscore</div>
    <div class="lv-score">${s.score}</div>
    <div class="lv-words">${words(s)}</div>
    <div class="lv-stats">${s.solved} van de ${s.total} opdrachten opgelost · ${s.hints} hint${s.hints === 1 ? '' : 's'} · ${s.wrong} foute poging${s.wrong === 1 ? '' : 'en'}</div>
    <div class="lv-bord">👀 Kijk naar het digibord voor de uitslag!</div>
    <button class="lv-new" id="lv-new" type="button">Nieuwe escape room starten op dit apparaat</button>`;
  end.classList.add('on');
  const b = document.getElementById('lv-new');
  b.onclick = () => { if (b.dataset.sure) { window.__ERC.reset(); return } b.dataset.sure = 1; b.textContent = 'Zeker weten? Klik nogmaals'; };
}

// Oude ronde van een vorige les? Dan automatisch opnieuw beginnen (startscherm met lescode).
// Het eindscherm blijft terugkomen tot NA_AFLOOP minuten nadat de klok op 0 had moeten staan;
// daarna is het een nieuwe les en wordt de lokale stand gewist (scores staan al in Firebase).
const NA_AFLOOP = 20;   // minuten
function oudeRonde(s) {
  if (!s.start) return false;
  const eind = s.end || (s.start + (s.limit + s.pen) * 1000);
  return Date.now() > eind + NA_AFLOOP * 60000;
}
if (!PREVIEW && window.__ER && oudeRonde(window.__ER())) { window.__ERC.reset(); await new Promise(() => {}); }

// Al afgesloten (bijv. na herladen): eindscherm direct tonen, ook zonder internet.
if (!PREVIEW && window.__ER && window.__ER().locked) showEnd();

// ---------- Firebase ----------
let api, db, uid, offset = 0, sess = null, unsub = null, last = '';
const now = () => Date.now() + offset;
const sRef = (les) => api.ref(db, `sessies/${ROOM}/${les}`);
const tRef = (les) => api.ref(db, `escaperooms/${ROOM}/${les}/${uid}`);
if (PREVIEW) dot.remove();
else try {
  const [{ initializeApp }, { getAuth, signInAnonymously }, dbm] = await Promise.all([import(V + 'firebase-app.js'), import(V + 'firebase-auth.js'), import(V + 'firebase-database.js')]);
  api = dbm;
  const app = initializeApp(firebaseConfig);
  db = dbm.getDatabase(app);
  uid = (await signInAnonymously(getAuth(app))).user.uid;
  dbm.onValue(dbm.ref(db, '.info/serverTimeOffset'), (s) => { offset = s.val() || 0; });
  dbm.onValue(dbm.ref(db, '.info/connected'), (s) => st(s.val() ? '● live verbonden' : '● offline – scores worden later verstuurd', s.val() ? '#1a7f37cc' : '#b35900cc'));
  window.__LIVE = { join };
  window.__LIVE_PENDING = false;
  const s = window.__ER();
  if (s.les && s.joined && !s.locked) watch(s.les);
  setInterval(loop, 1000);
} catch (e) {
  console.warn('Live sessie niet beschikbaar:', e);
  window.__LIVE_PENDING = false;
  st('● geen live scorebord', '#8b1a1acc');
}


async function join(team, les) {
  const b = document.getElementById('startb');
  if (b) b.disabled = true;
  smsg('Verbinden…');
  try {
    const snap = await api.get(sRef(les));
    const v = snap.val();
    if (!v) { smsg('Deze lescode bestaat niet. Controleer de code op het bord.'); return; }
    if (v.state === 'ended' || (v.endAt && now() >= v.endAt)) { smsg('Deze escape room is al afgelopen. Inloggen kan niet meer.'); return; }
    await api.set(tRef(les), payload({ team, start: 0, end: 0, hints: 0, wrong: 0, solved: 0, total: window.__ER().total, doors: 0, ndoors: window.__ER().ndoors, score: 0, tampered: false }));
    smsg('');
    window.__ERC.join(team, les);
    watch(les);
  } catch (e) {
    console.warn(e);
    smsg('Inloggen lukt niet (' + (e.code || e.message) + '). Vraag je docent om hulp.');
  } finally { if (b) b.disabled = false; }
}

function watch(les) {
  if (unsub) unsub();
  document.getElementById('lv-wteam').textContent = window.__ER().team;
  unsub = api.onValue(sRef(les), (snap) => { sess = snap.val(); loop(); });
  api.onValue(api.ref(db, `escaperooms/${ROOM}/${les}`), (snap) => {
    const n = Object.keys(snap.val() || {}).length;
    document.getElementById('lv-wn').textContent = n ? `${n} team${n === 1 ? '' : 's'} ingelogd` : '';
  });
}

function loop() {
  if (!window.__ER) return;
  const s = window.__ER();
  if (!s.joined || !s.les) return;
  if (s.locked) { if (!end.classList.contains('on')) showEnd(); push(); return; }
  if (!sess) return;
  const t = now();
  const over = sess.state === 'ended' || (sess.endAt && t >= sess.endAt);
  if (over && !s.start) { window.__ERC.reset(); return; }   // ingelogd maar nooit gestart: gewoon opnieuw beginnen
  if (over) { window.__ERC.lock(s.end ? 'klaar' : 'tijd'); showEnd(); push(); return; }
  if (sess.state === 'running' && sess.startAt) {
    if (!s.start) {
      const left = Math.ceil((sess.startAt - t) / 1000);
      if (left > 0) {
        document.getElementById('lv-wbody').innerHTML = `<p>De escape room start over</p><div id="lv-count">${left}</div>`;
        wait.classList.add('on');
        return;
      }
      wait.classList.remove('on');
      window.__ERC.begin(sess.startAt - offset);
    } else if (!s.end) {
      const leftOwn = s.limit - (Date.now() - s.start) / 1000 - s.pen;
      if (leftOwn <= 0) { window.__ERC.lock('tijd'); showEnd(); push(); return; }
    }
    push();
  } else if (!s.start) {
    wait.classList.add('on');
  }
}

function payload(d) {
  return { ...d, team: String(d.team).slice(0, 30), score: Math.max(0, Math.min(2000, Math.round(d.score))), updated: api.serverTimestamp() };
}
async function push() {
  if (!db || !uid) return;
  const s = window.__ER();
  if (!s.les || !s.joined) return;
  const d = { team: s.team, start: s.start, end: s.end, hints: s.hints, wrong: s.wrong, solved: s.solved, total: s.total, doors: s.doors, ndoors: s.ndoors, score: s.score, tampered: s.tampered };
  const key = JSON.stringify(d);
  if (key === last) return;
  last = key;
  try { await api.update(tRef(s.les), payload(d)); }
  catch (e) { last = ''; console.warn('Versturen mislukt:', e); }
}
