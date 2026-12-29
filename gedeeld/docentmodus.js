// =====================================================================
// Docentmodus voor storchart.github.io (escape rooms, De Beklimming, Individueel oefenen, Denkwerk)
// - één docentwachtwoord, ingevoerd op de startpagina (index.html#docent)
// - bekijkmodus (?docent=1): alles open, geen klok, niets opslaan,
//   niets naar het scorebord of de voortgang, bij elke vraag "Toon antwoord"
// - ook het docentpaneel in de escape rooms gebruikt dit wachtwoord
// Alleen een SHA-256-hash van het wachtwoord staat in deze code.
// Gebruik: <script src="docentmodus.js"></script> na het hoofdscript.
// (Het docentdashboard van Individueel oefenen heeft bewust een eigen wachtwoord.)
// =====================================================================
// Startpagina vinden vanuit elke map: dit script staat in gedeeld/, de startpagina één map hoger.
const __DM_HOME = new URL('../#docent', document.currentScript.src).href;
(async () => {
  const HASH = 'ad962351e09a84ab3420ffb05ef4403b03c7f913c0d269a47bc7cd2a3ad2ce56';
  const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, '0')).join('');
  window.__pwOk = async (pw) => (await sha(String(pw || '').trim().toLowerCase())) === HASH;

  if (!new URLSearchParams(location.search).has('docent')) return;
  const SOORT = window.__ERC ? 'escape' : document.getElementById('vrKaart') ? 'oefenen' : (typeof SETS_LIJST !== 'undefined') ? 'beklimming' : window.__DENKWERK ? 'denkwerk' : null;
  if (!SOORT) return;

  const css = document.createElement('style');
  css.textContent = `
  #dm-bar{position:fixed;top:0;left:0;right:0;z-index:10050;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;padding:8px max(3vw,12px);background:#6d28d9;color:#fff;font:600 15px system-ui,sans-serif;box-shadow:0 2px 10px #0006}
  #dm-bar button,#dm-bar a{font:600 14px system-ui,sans-serif;background:#ffffff22;color:#fff;border:1px solid #ffffff55;border-radius:8px;padding:6px 12px;cursor:pointer;text-decoration:none}
  #dm-bar button:hover,#dm-bar a:hover{background:#ffffff38}
  #dm-bar .dm-acts{display:flex;gap:8px;flex-wrap:wrap}
  body.dm-on{padding-top:52px}
  body.dm-on .meter:has(#clock){visibility:hidden}
  body.dm-on #lv-dot{display:none}
  .dm-ans{margin-top:10px;border-top:1px dashed #7c3aed88;padding-top:8px}
  .dm-btn{font:600 13px system-ui,sans-serif;background:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd;border-radius:8px;padding:5px 10px;cursor:pointer}
  .dm-txt{margin-top:8px;background:#f5f3ff;color:#2e1065;border-left:4px solid #7c3aed;border-radius:6px;padding:8px 10px;font-size:15px;line-height:1.45}
  .dm-txt small{display:block;color:#5b21b6;margin-top:6px}
  #dm-pw{position:fixed;inset:0;z-index:10060;display:flex;align-items:center;justify-content:center;background:#0d1117ee;font-family:system-ui,sans-serif;color:#e6edf3}
  #dm-pw .box{background:#161b22;border:1px solid #30363d;border-radius:14px;padding:24px;max-width:360px;width:92%;text-align:center}
  #dm-pw input{font:inherit;font-size:1.1rem;padding:9px 12px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#e6edf3;width:100%;margin:12px 0}
  #dm-pw button{font:700 1rem system-ui,sans-serif;padding:9px 18px;border-radius:8px;border:0;background:#7c3aed;color:#fff;cursor:pointer}
  #dm-pw .fout{color:#f85149;min-height:1.2em;margin:6px 0 0}
  body.dm-on #kopRechts{display:none!important}
  #dm-bk{position:fixed;inset:52px 0 0 0;z-index:10040;overflow:auto;background:#0d1117;color:#e6edf3;font-family:system-ui,sans-serif;padding:20px max(4vw,14px) 60px}
  #dm-bk .w{max-width:900px;margin:0 auto}
  #dm-bk h1{margin:0 0 6px}#dm-bk h2{margin:28px 0 10px;color:#e3b341}
  #dm-bk select{font:inherit;font-size:1.05rem;padding:8px 10px;border-radius:8px;border:1px solid #30363d;background:#161b22;color:#e6edf3}
  #dm-bk .q{background:#161b22;border:1px solid #30363d;border-radius:12px;padding:14px 16px;margin:10px 0}
  #dm-bk .q .nr{color:#9da7b3;font-size:.85rem;margin-bottom:4px}
  #dm-bk .q .opt{margin:6px 0 0 0;padding:0;list-style:none}
  #dm-bk .q .opt li{padding:6px 10px;border:1px solid #30363d;border-radius:8px;margin:5px 0}
  #dm-bk .q.open .opt li.ok{border-color:#3fb950;background:#3fb95022;font-weight:600}
  #dm-bk .q .grafiek{background:#fff;border-radius:8px;max-width:560px;margin:8px 0}
  #dm-bk .q .grafiek svg{width:100%;height:auto;display:block}
  #dm-bk .dm-txt{color:#2e1065}
  `;
  document.head.appendChild(css);

  const tok = sessionStorage.getItem('er-docent');
  if (!(tok && (await window.__pwOk(tok)))) { prompt(); return; }
  start();

  function prompt() {
    const o = document.createElement('div');
    o.id = 'dm-pw';
    o.innerHTML = `<div class="box"><h2 style="margin:0">🔑 Docent</h2><p style="color:#9da7b3;margin:.5em 0 0">Wachtwoord voor de bekijkmodus</p>
      <input type="password" id="dm-in" autocomplete="current-password"><button id="dm-go" type="button">Openen</button><p class="fout" id="dm-f"></p>
      <p style="margin:.8em 0 0"><a href="${__DM_HOME}" style="color:#9da7b3">Terug naar de startpagina</a></p></div>`;
    document.body.appendChild(o);
    const go = async () => {
      const v = document.getElementById('dm-in').value;
      if (await window.__pwOk(v)) { sessionStorage.setItem('er-docent', v); o.remove(); start(); }
      else { document.getElementById('dm-f').textContent = 'Onjuist wachtwoord.'; document.getElementById('dm-in').value = ''; }
    };
    document.getElementById('dm-go').onclick = go;
    document.getElementById('dm-in').onkeydown = (e) => { if (e.key === 'Enter') go(); };
    setTimeout(() => document.getElementById('dm-in').focus(), 50);
  }

  function start() {
    window.__PREVIEW = true;
    document.body.classList.add('dm-on');
    const naam = { escape: 'alle kamers open', beklimming: 'alle vragensets met antwoorden', oefenen: 'alle paragrafen open, er wordt geen voortgang bewaard', denkwerk: 'alle stappen open' }[SOORT];
    const bar = document.createElement('div');
    bar.id = 'dm-bar';
    bar.innerHTML = `<span>👁 Docent · bekijkmodus — ${naam}; niets wordt opgeslagen of verstuurd</span>
      <span class="dm-acts"><button id="dm-all" type="button">Alle antwoorden tonen</button>${SOORT === 'escape' ? '<button id="dm-reset" type="button">↺ Opnieuw</button>' : ''}<a href="${__DM_HOME}">✕ Sluiten</a></span>`;
    document.body.appendChild(bar);
    let all = false;
    const knop = (open) => open ? '🙈 Verberg antwoord' : '👁 Toon antwoord';
    const box = (html, open, opToggle) => {
      const d = document.createElement('div');
      d.className = 'dm-ans';
      d.innerHTML = `<button class="dm-btn" type="button">${knop(open)}</button><div class="dm-txt" ${open ? '' : 'hidden'}>${html}</div>`;
      d.querySelector('.dm-btn').onclick = () => {
        const t = d.querySelector('.dm-txt'), nu = t.hidden;
        t.hidden = !nu; d.querySelector('.dm-btn').textContent = knop(nu); opToggle && opToggle(nu);
      };
      return d;
    };
    const zetAlle = (f) => { document.getElementById('dm-all').onclick = (e) => { all = !all; e.target.textContent = all ? 'Alle antwoorden verbergen' : 'Alle antwoorden tonen'; f(); }; };

    /* ───── escape rooms ───── */
    if (SOORT === 'escape') {
      const shown = new Set();
      window.__ERC.preview();
      const fill = () => {
        document.querySelectorAll('#room p.msg').forEach((m) => {
          if (/seconden geblokkeerd/.test(m.textContent)) m.textContent = m.textContent.replace(/Deze opdracht is \d+ seconden geblokkeerd\.?\s*/, '(Bekijkmodus: geen blokkade.) ');
        });
        document.querySelectorAll('#room article').forEach((art) => {
          const m = art.querySelector('p.msg[id^="m"]');
          if (!m || art.querySelector('.dm-ans')) return;
          const id = m.id.slice(1);
          let ans = '', hint = '';
          try { ans = window.__ERshow(id); } catch (e) { ans = '(niet beschikbaar)'; }
          try { hint = window.__ERq(id)?.h || ''; } catch (e) {}
          art.appendChild(box(`<b>Antwoord:</b> ${ans}${hint ? `<small><b>Hint:</b> ${hint}</small>` : ''}`, all || shown.has(id), (o) => o ? shown.add(id) : shown.delete(id)));
        });
      };
      new MutationObserver(fill).observe(document.getElementById('room'), { childList: true, subtree: true });
      fill();
      zetAlle(() => { shown.clear(); document.querySelectorAll('.dm-ans').forEach((x) => x.remove()); fill(); });
      document.getElementById('dm-reset').onclick = () => { shown.clear(); window.__ERC.preview(); };
      return;
    }

    /* ───── Individueel oefenen ───── */
    if (SOORT === 'oefenen') {
      const wacht = (n = 0) => { if (window.__oefenenPreview && window.__oefenen) return window.__oefenenPreview(); if (n < 100) setTimeout(() => wacht(n + 1), 100); };
      wacht();
      const antwoord = () => {
        const O = window.__oefenen, q = O && O.q;
        if (!q) return null;
        if (q.soort === 'mc') return `<b>Antwoord:</b> ${(q.v.find((x) => x.i === q.it.a) || {}).t || '?'}${q.it.uitleg ? `<small>${q.it.uitleg}</small>` : ''}`;
        if (q.soort === 'twee') return `<b>Antwoord:</b> ${(q.v1.find((x) => x.i === q.it.a1) || {}).t || '?'} — <b>reden:</b> ${(q.v2.find((x) => x.i === q.it.a2) || {}).t || '?'}${q.it.uitleg ? `<small>${q.it.uitleg}</small>` : ''}`;
        const f = (u) => (u === '-' || u === '' || !u) ? 1 : (O.EH[u] ? O.EH[u].f : 1);
        const lijn = `${O.fmt(q.antw / f(q.eh), q.sig)}${q.eh && q.eh !== '-' ? ' ' + q.eh : ''}`;
        const uitleg = (q.uitleg || '').replace('{{ANTW}}', `<b>${lijn}</b>`);
        return `<b>Antwoord:</b> ${lijn} <span style="opacity:.75">(${q.sig} significante cijfers)</span>${uitleg ? `<small>${uitleg}</small>` : ''}`;
      };
      const kaart = document.getElementById('vrKaart');
      const fill = () => {
        if (kaart.querySelector('.dm-ans') || !kaart.querySelector('.vraagtekst')) return;
        const html = antwoord(); if (!html) return;
        const plek = kaart.querySelector('.fig') || kaart.querySelector('.vraagtekst');
        plek.after(box(html, all));
      };
      new MutationObserver(fill).observe(kaart, { childList: true, subtree: true });
      zetAlle(() => { kaart.querySelectorAll('.dm-ans').forEach((x) => x.remove()); fill(); });
      return;
    }

    /* ───── Denkwerk ───── */
    if (SOORT === 'denkwerk') {
      const wacht = (n = 0) => { if (window.__denkwerk) return window.__denkwerk.preview(); if (n < 100) setTimeout(() => wacht(n + 1), 100); };
      wacht();
      zetAlle(() => window.__denkwerk && window.__denkwerk.alles(all));
      return;
    }

    /* ───── De Beklimming: overzicht van alle vragen ───── */
    const bk = document.createElement('div');
    bk.id = 'dm-bk';
    bk.innerHTML = `<div class="w"><h1>🏔️ De Beklimming – alle vragen</h1>
      <p style="color:#9da7b3">Kies een vragenset. Per kamp zie je alle vragen; met de knop zie je het antwoord, de hint en de uitleg.</p>
      <select id="dm-set">${SETS_LIJST.map((x) => `<option value="${x.id}">${esc(x.titel)}</option>`).join('')}</select>
      <div id="dm-lijst"></div></div>`;
    document.body.appendChild(bk);
    const getal = (x) => nl(Number(Number(x).toPrecision(4)));
    const toon = async () => {
      const L = document.getElementById('dm-lijst');
      L.innerHTML = '<p style="color:#9da7b3">Laden…</p>';
      let set;
      try { set = await laadSet(document.getElementById('dm-set').value); } catch (e) { L.innerHTML = `<p style="color:#f85149">${esc(e.message)}</p>`; return; }
      L.innerHTML = '';
      set.kampen.forEach((kamp, ki) => {
        const K = KAMPEN[ki] || { naam: 'Kamp ' + (ki + 1), soort: '' };
        const h = document.createElement('h2');
        h.textContent = `Kamp ${ki + 1} · ${K.naam} (${K.soort === 'mc' ? 'meerkeuze' : 'rekenen'}, ${kamp.vragen.length} vragen)`;
        L.appendChild(h);
        kamp.vragen.forEach((Q, qi) => {
          const d = document.createElement('div');
          d.className = 'q' + (all ? ' open' : '');
          let html = `<div class="nr">Vraag ${qi + 1}</div>${Q.grafiek ? `<div class="grafiek">${tekenGrafiek(Q.grafiek)}</div>` : ''}<div>${Q.v}</div>`;
          if (Q.o) html += `<ol class="opt" type="A">${Q.o.map((o, i) => `<li class="${i === Q.a ? 'ok' : ''}">${String.fromCharCode(65 + i)}. ${o}</li>`).join('')}</ol>`;
          d.innerHTML = html;
          const ant = Q.o ? `<b>Antwoord:</b> ${String.fromCharCode(65 + Q.a)}. ${Q.o[Q.a]}` : `<b>Antwoord:</b> ${getal(Q.a)} ${esc(Q.eenheid || '')} <span style="opacity:.75">(marge ${Math.round((Q.tol || 0) * 100)}%)</span>`;
          d.appendChild(box(`${ant}${Q.hint ? `<small><b>Hint:</b> ${Q.hint}</small>` : ''}${Q.uitleg ? `<small><b>Uitleg:</b> ${Q.uitleg}</small>` : ''}`, all, (o) => d.classList.toggle('open', o)));
          L.appendChild(d);
        });
      });
    };
    document.getElementById('dm-set').onchange = toon;
    zetAlle(toon);
    toon();
  }
})();
