// =====================================================================
// Docentlogin voor de docentpagina's (docent/ en oefenen/docent.html).
// Echt Firebase-account (e-mail + wachtwoord), aangemaakt in de Firebase-console.
// De Firebase-regels geven alleen dát account (zijn UID staat in firebase-regels.json)
// toegang tot het docentdeel. Leerlingpagina's blijven anoniem inloggen.
// Gebruik (in een module-script, na het laden van firebase-auth.js als Au):
//   const user = await window.docentLogin(Au, app);   // wacht tot de docent is ingelogd
// Eén keer per apparaat/browser inloggen; Firebase onthoudt het daarna.
// =====================================================================
window.docentLogin = async function (Au, app) {
  const auth = Au.getAuth(app);
  if (auth.authStateReady) await auth.authStateReady();
  else await new Promise(r => { const u = Au.onAuthStateChanged(auth, () => { u(); r(); }); });
  const knop = user => {
    let b = document.getElementById('docentUit');
    if (!b) {
      b = document.createElement('div'); b.id = 'docentUit';
      b.style.cssText = 'position:fixed;top:8px;right:12px;z-index:70;font:13px system-ui,sans-serif;color:#8b949e;background:#161b22cc;border:1px solid #30363d;border-radius:8px;padding:4px 10px';
      document.body.appendChild(b);
    }
    b.innerHTML = `Docent: ${String(user.email || '').replace(/[<>&"]/g, '')} · <a href="#" style="color:#58a6ff">uitloggen</a>`;
    b.querySelector('a').onclick = async e => { e.preventDefault(); await Au.signOut(auth); location.reload(); };
  };
  if (auth.currentUser && !auth.currentUser.isAnonymous) { knop(auth.currentUser); return auth.currentUser; }
  return new Promise(resolve => {
    const o = document.createElement('div');
    o.style.cssText = 'position:fixed;inset:0;z-index:80;background:#0d1117;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;color:#e6edf3';
    o.innerHTML = `<form style="background:#161b22;border:1px solid #30363d;border-radius:12px;padding:24px;width:min(420px,92vw)">
      <h2 style="margin:0 0 6px">Docent inloggen</h2>
      <p style="color:#8b949e;margin:0 0 14px;font-size:.95rem">Log in met je docentaccount. Op dit apparaat blijf je daarna ingelogd tot je uitlogt.</p>
      <input id="dlMail" type="email" autocomplete="username" placeholder="e-mailadres" required style="width:100%;font:inherit;padding:9px 10px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#e6edf3;margin-bottom:8px">
      <input id="dlPw" type="password" autocomplete="current-password" placeholder="wachtwoord" required style="width:100%;font:inherit;padding:9px 10px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#e6edf3">
      <button style="width:100%;margin-top:12px;font:inherit;font-weight:700;padding:10px;border:0;border-radius:8px;background:#3fb950;color:#04120a;cursor:pointer">Inloggen</button>
      <p id="dlInfo" style="color:#f85149;min-height:1.2em;margin:10px 0 0;font-size:.9rem"></p>
      <a href="#" id="dlVergeten" style="color:#58a6ff;font-size:.85rem">Wachtwoord vergeten?</a></form>`;
    document.body.appendChild(o);
    const f = o.querySelector('form'), info = o.querySelector('#dlInfo');
    o.querySelector('#dlMail').focus();
    f.onsubmit = async e => {
      e.preventDefault(); info.style.color = '#8b949e'; info.textContent = 'Bezig…';
      try {
        const c = await Au.signInWithEmailAndPassword(auth, o.querySelector('#dlMail').value.trim(), o.querySelector('#dlPw').value);
        o.remove(); knop(c.user); resolve(c.user);
      } catch (err) {
        info.style.color = '#f85149';
        info.textContent = /invalid|wrong|not-found|credential/.test(err.code || '') ? 'E-mailadres of wachtwoord klopt niet.'
          : err.code === 'auth/too-many-requests' ? 'Te veel pogingen. Probeer het over een paar minuten opnieuw.'
          : err.code === 'auth/operation-not-allowed' ? 'Inloggen met e-mail staat nog niet aan in de Firebase-console.'
          : 'Inloggen mislukt (' + (err.code || err.message) + ').';
      }
    };
    o.querySelector('#dlVergeten').onclick = async e => {
      e.preventDefault(); const m = o.querySelector('#dlMail').value.trim();
      if (!m) { info.style.color = '#f85149'; info.textContent = 'Vul eerst je e-mailadres in.'; return; }
      try { await Au.sendPasswordResetEmail(auth, m); } catch (err) { console.warn(err); }
      info.style.color = '#3fb950'; info.textContent = 'Als dit adres bij een docentaccount hoort, krijg je een mail om een nieuw wachtwoord te kiezen.';
    };
  });
};
