/* =========================================================
   Frases para repetir — lógica
   Audio con la voz pt-BR del navegador (Web Speech API),
   modos de práctica y avance en localStorage.
   ========================================================= */
(function () {
  "use strict";

  const D = window.FRASES;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reducirMov = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Almacenamiento seguro ---------- */
  const store = {
    read(k, fallback) { try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };
  const KEY = "pt16-frases-v1";
  const st = store.read(KEY, {}) || {};
  st.prefs = Object.assign({ rate: 0.9, pausa: 1.5, verEs: true, ocultarPt: false, voz: null }, st.prefs || {});
  st.hechas = st.hechas || {};
  const guardar = () => store.write(KEY, st);

  /* ---------- Tema (compartido con el inicio) ---------- */
  const raiz = document.documentElement;
  const temaGuardado = store.read("pt16-tema", null);
  if (temaGuardado) raiz.setAttribute("data-theme", temaGuardado);
  $("#themeBtn").addEventListener("click", () => {
    const oscuro = raiz.getAttribute("data-theme") === "dark" ||
      (!raiz.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const nuevo = oscuro ? "light" : "dark";
    raiz.setAttribute("data-theme", nuevo);
    store.write("pt16-tema", nuevo);
  });

  const anunciar = (t) => { $("#anuncio").textContent = t; };

  /* ---------- Voz ---------- */
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voz = null;
  const selVoz = $("#voz");
  const aviso = $("#vozAviso");

  function cargarVoces() {
    if (!synth) {
      selVoz.innerHTML = "<option>Sin audio</option>";
      selVoz.disabled = true;
      aviso.textContent = "Tu navegador no tiene síntesis de voz. Prueba con Chrome, Edge o Safari actualizados. Puedes practicar igual leyendo en voz alta.";
      return;
    }
    const todas = synth.getVoices();
    const br = todas.filter((v) => /^pt[-_]br/i.test(v.lang));
    const otrasPt = todas.filter((v) => /^pt/i.test(v.lang) && !br.includes(v));
    const lista = br.concat(otrasPt);
    if (!lista.length) {
      voz = null;
      selVoz.innerHTML = "<option>Voz del sistema</option>";
      selVoz.disabled = true;
      aviso.textContent = todas.length
        ? "No encontré una voz en portugués en este dispositivo. Instala la voz «Português (Brasil)» en la configuración de idioma de tu sistema y recarga la página."
        : "";
      return;
    }
    selVoz.disabled = false;
    voz = lista.find((v) => v.name === st.prefs.voz) ||
      br.find((v) => /google|luciana|francisca|thalita|natural|online/i.test(v.name)) ||
      lista[0];
    selVoz.innerHTML = lista.map((v, i) =>
      `<option value="${i}" ${v === voz ? "selected" : ""}>${esc(v.name.replace(/^Microsoft\s+/, ""))} · ${esc(v.lang)}</option>`).join("");
    selVoz.onchange = () => { voz = lista[+selVoz.value]; st.prefs.voz = voz.name; guardar(); decir("Oi, tudo bem?"); };
    aviso.textContent = br.length ? "" : "Solo encontré una voz de Portugal. Sirve, pero suena distinto al portugués de Brasil.";
  }
  cargarVoces();
  if (synth && "onvoiceschanged" in synth) synth.onvoiceschanged = cargarVoces;

  const vivos = new Set(); // evita que Chrome descarte el audio antes de terminar
  function decir(texto) {
    return new Promise((res) => {
      if (!synth) { setTimeout(() => res(texto.length * 70), 600); return; }
      const u = new SpeechSynthesisUtterance(texto.replace(/[«»]/g, ""));
      u.lang = voz ? voz.lang : "pt-BR";
      if (voz) u.voice = voz;
      u.rate = st.prefs.rate;
      const t0 = performance.now();
      let listo = false;
      const fin = () => {
        if (listo) return;
        listo = true; vivos.delete(u); clearTimeout(guardia);
        res(performance.now() - t0);
      };
      const guardia = setTimeout(fin, 4000 + (texto.length * 160) / u.rate);
      u.onend = fin; u.onerror = fin;
      vivos.add(u);
      synth.speak(u);
    });
  }
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const estimar = (t) => (t.length * 75) / st.prefs.rate + 900;

  /* ---------- Control de reproducción ---------- */
  let ejec = 0;
  let raizActiva = null;

  function limpiar() {
    $$(".sonando, .turno, .esconde-pt").forEach((el) => { el.classList.remove("sonando", "turno", "esconde-pt"); el.style.removeProperty("--turno"); });
    $$("[data-stop]").forEach((b) => (b.hidden = true));
    $$(".corriendo").forEach((el) => el.classList.remove("corriendo"));
    raizActiva = null;
  }
  function detener() {
    ejec++;
    if (synth) synth.cancel();
    limpiar();
  }
  const vigente = (tk) => tk === ejec;

  function enfocar(el) {
    const r = el.getBoundingClientRect();
    if (r.top < 70 || r.bottom > window.innerHeight - 20) el.scrollIntoView({ block: "center", behavior: reducirMov ? "auto" : "smooth" });
  }
  async function sonar(el, texto, tk) {
    if (!vigente(tk)) return 0;
    el.classList.add("sonando");
    enfocar(el);
    const d = await decir(texto);
    el.classList.remove("sonando");
    return d;
  }
  async function turno(el, ms, tk) {
    if (!vigente(tk)) return;
    el.classList.add("turno");
    el.style.setProperty("--turno", `${Math.round(ms)}ms`);
    enfocar(el);
    anunciar("Tu turno");
    await esperar(ms);
    el.classList.remove("turno");
  }
  const revelar = (el) => el.classList.add("revelada");

  async function correr(root, fn) {
    detener();
    const tk = ejec;
    raizActiva = root;
    root.classList.add("corriendo");
    $$("[data-stop]", root).forEach((b) => (b.hidden = false));
    if (synth) await esperar(80); // Safari necesita un respiro después de cancel()
    await fn(tk);
    const completo = vigente(tk);
    if (completo) limpiar();
    return completo;
  }

  /* ---------- Preferencias ---------- */
  function aplicarPrefs() {
    document.body.classList.toggle("sin-es", !st.prefs.verEs);
    document.body.classList.toggle("ocultar-pt", st.prefs.ocultarPt);
    $("#verEs").checked = st.prefs.verEs;
    $("#ocultarPt").checked = st.prefs.ocultarPt;
    $$("#velocidad [data-rate]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.rate === st.prefs.rate)));
    $$("#pausa [data-pausa]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.pausa === st.prefs.pausa)));
  }
  $("#velocidad").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rate]"); if (!b) return;
    st.prefs.rate = +b.dataset.rate; guardar(); aplicarPrefs();
    if (!raizActiva) decir("Tudo certo?");
  });
  $("#pausa").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pausa]"); if (!b) return;
    st.prefs.pausa = +b.dataset.pausa; guardar(); aplicarPrefs();
  });
  $("#verEs").addEventListener("change", (e) => { st.prefs.verEs = e.target.checked; guardar(); aplicarPrefs(); });
  $("#ocultarPt").addEventListener("change", (e) => {
    st.prefs.ocultarPt = e.target.checked; guardar(); aplicarPrefs();
    $$(".revelada").forEach((el) => el.classList.remove("revelada"));
  });

  /* ---------- Plantillas ---------- */
  const ICONO = `<svg class="ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" fill="currentColor"/></svg>`;

  /* Sonidos */
  $("#sonidos").innerHTML = D.sonidos.map((s) => `<li><b>${esc(s.t)}</b><span>${esc(s.ej)}</span></li>`).join("");

  /* Respuestas automáticas */
  $("#rapidasGrid").innerHTML = D.rapidas.map((r, i) => `
    <button type="button" class="rapida" data-rapida="${i}">
      <span class="rapida__q"><span class="pt" lang="pt-BR">${esc(r.q)}</span><span class="es">${esc(r.qes)}</span></span>
      <span class="rapida__a oculta-pt"><span class="pt" lang="pt-BR">${esc(r.a)}</span><span class="es">${esc(r.aes)}</span></span>
      ${ICONO}
    </button>`).join("");

  async function rapidaSola(card, tk, practicar) {
    const r = D.rapidas[+card.dataset.rapida];
    await sonar(card, r.q, tk);
    if (practicar) {
      card.classList.add("esconde-pt"); // la respuesta se ve recién después de tu turno
      await turno(card, estimar(r.a) * st.prefs.pausa, tk);
      card.classList.remove("esconde-pt");
    } else await esperar(350);
    if (!vigente(tk)) return;
    revelar($(".rapida__a", card));
    await sonar(card, r.a, tk);
  }
  $("#rapidasGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-rapida]"); if (!card) return;
    correr($("#rapidas"), (tk) => rapidaSola(card, tk, false));
  });
  $("#rapidasPlay").addEventListener("click", () => {
    const sec = $("#rapidas");
    if (st.prefs.ocultarPt) $$(".rapida__a.revelada", sec).forEach((el) => el.classList.remove("revelada"));
    correr(sec, async (tk) => {
      for (const card of $$(".rapida", sec)) {
        if (!vigente(tk)) return;
        await rapidaSola(card, tk, true);
        await esperar(500);
      }
    });
  });

  /* Escenas */
  const filtros = ["Todas", ...Array.from(new Set(D.escenas.map((e) => e.cat))), "Sin practicar"];
  let filtro = "Todas";

  function textoHechas(id) {
    const n = st.hechas[id] || 0;
    return n ? `Practicada ${n} ${n === 1 ? "vez" : "veces"}` : "Sin practicar";
  }

  function pintarEscenas() {
    $("#escenasList").innerHTML = D.escenas.map((s) => `
      <article class="escena" id="esc-${esc(s.id)}" data-cat="${esc(s.cat)}">
        <div class="escena__head">
          <div>
            <span class="tag tag--cat">${esc(s.cat)} · ${esc(s.nivel)}</span>
            <h3>${esc(s.titulo)}</h3>
            <p class="escena__sit">${esc(s.situacion)}</p>
          </div>
          <span class="escena__hecha ${st.hechas[s.id] ? "is-hecha" : ""}" data-hecha="${esc(s.id)}">${textoHechas(s.id)}</span>
        </div>
        <div class="runbar">
          <button class="btn btn--s" type="button" data-run="escuchar">Escuchar</button>
          <button class="btn btn--s btn--alt" type="button" data-run="repetir">Repetir frase a frase</button>
          <button class="btn btn--s btn--alt" type="button" data-run="rol" data-rol="a">Role-play: ${esc(s.roles.a.toLowerCase())}</button>
          <button class="btn btn--s btn--alt" type="button" data-run="rol" data-rol="b">Role-play: ${esc(s.roles.b)}</button>
          <button class="btn btn--s btn--ghost" type="button" data-stop hidden>Detener</button>
        </div>
        <ol class="dialogo">
          ${s.lineas.map(([rol, pt, es], i) => `
          <li class="linea linea--${rol}" data-i="${i}">
            <button type="button" class="linea__btn oculta-pt" data-say="${esc(pt)}">
              <span class="linea__quien">${esc(s.roles[rol])}</span>
              <span class="linea__txt"><span class="pt" lang="pt-BR">${esc(pt)}</span><span class="es">${esc(es)}</span></span>
              ${ICONO}
            </button>
          </li>`).join("")}
        </ol>
        <p class="dica"><b>Dica:</b> ${esc(s.dica)}</p>
      </article>`).join("");
    aplicarFiltro();
  }

  function pintarFiltros() {
    $("#escenaFiltros").innerHTML = filtros.map((f) =>
      `<button type="button" class="chip" data-filtro="${esc(f)}" aria-pressed="${f === filtro}">${esc(f)}</button>`).join("");
  }
  function aplicarFiltro() {
    $$(".escena").forEach((el) => {
      const id = el.id.slice(4);
      const ver = filtro === "Todas" || (filtro === "Sin practicar" ? !st.hechas[id] : el.dataset.cat === filtro);
      el.hidden = !ver;
    });
  }
  $("#escenaFiltros").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filtro]"); if (!b) return;
    filtro = b.dataset.filtro; pintarFiltros(); aplicarFiltro();
  });

  async function correrEscena(art, modo, rolPropio) {
    const s = D.escenas.find((x) => `esc-${x.id}` === art.id);
    const items = $$(".linea", art);
    if (st.prefs.ocultarPt) $$(".revelada", art).forEach((el) => el.classList.remove("revelada"));
    const ok = await correr(art, async (tk) => {
      for (let i = 0; i < s.lineas.length; i++) {
        if (!vigente(tk)) return;
        const [rol, pt] = s.lineas[i];
        const li = items[i];
        const btn = $(".linea__btn", li);
        if (modo === "escuchar") {
          revelar(btn);
          await sonar(li, pt, tk);
          await esperar(380);
        } else if (modo === "repetir") {
          revelar(btn);
          const d = await sonar(li, pt, tk);
          await turno(li, Math.max(1400, d * st.prefs.pausa) + 300, tk);
        } else if (rol !== rolPropio) {
          revelar(btn);
          await sonar(li, pt, tk);
          await esperar(300);
        } else {
          li.classList.add("esconde-pt"); // en tu turno ves solo el español
          await turno(li, estimar(pt) * st.prefs.pausa, tk);
          li.classList.remove("esconde-pt");
          if (!vigente(tk)) return;
          revelar(btn);
          await sonar(li, pt, tk); // la versión modelo, para comparar
          await esperar(450);
        }
      }
    });
    if (ok && modo !== "escuchar") {
      st.hechas[s.id] = (st.hechas[s.id] || 0) + 1;
      guardar();
      const tag = $(`[data-hecha="${s.id}"]`);
      tag.textContent = textoHechas(s.id);
      tag.classList.add("is-hecha");
      anunciar(`Conversación completada: ${s.titulo}`);
    }
  }

  $("#escenasList").addEventListener("click", (e) => {
    const run = e.target.closest("[data-run]");
    if (run) { correrEscena(run.closest(".escena"), run.dataset.run, run.dataset.rol); return; }
    const say = e.target.closest("[data-say]");
    if (say) {
      revelar(say);
      const li = say.closest(".linea");
      correr(say.closest(".escena"), (tk) => sonar(li, say.dataset.say, tk));
    }
  });

  /* Bloques */
  $("#bloquesGrid").innerHTML = D.bloques.map((b, i) => `
    <article class="bloque" data-bloque="${i}">
      <div class="bloque__head">
        <h3 lang="pt-BR">${esc(b.base)}</h3>
        <p>${esc(b.es)}</p>
      </div>
      <ul class="bloque__ej">
        ${b.ej.map(([pt, es]) => `
        <li><button type="button" class="linea__btn oculta-pt" data-say="${esc(pt)}">
          <span class="linea__txt"><span class="pt" lang="pt-BR">${esc(pt)}</span><span class="es">${esc(es)}</span></span>${ICONO}
        </button></li>`).join("")}
      </ul>
      <div class="runbar">
        <button class="btn btn--s btn--alt" type="button" data-repetir-bloque>Repetir los ejemplos</button>
        <button class="btn btn--s btn--ghost" type="button" data-stop hidden>Detener</button>
      </div>
    </article>`).join("");

  $("#bloquesGrid").addEventListener("click", (e) => {
    const art = e.target.closest(".bloque"); if (!art) return;
    if (e.target.closest("[data-repetir-bloque]")) {
      correr(art, async (tk) => {
        for (const li of $$(".bloque__ej li", art)) {
          if (!vigente(tk)) return;
          const btn = $(".linea__btn", li);
          revelar(btn);
          const d = await sonar(li, btn.dataset.say, tk);
          await turno(li, Math.max(1400, d * st.prefs.pausa) + 300, tk);
        }
      });
      return;
    }
    const say = e.target.closest("[data-say]");
    if (say) { revelar(say); correr(art, (tk) => sonar(say.closest("li"), say.dataset.say, tk)); }
  });

  /* Muletillas */
  $("#muletillasBody").innerHTML = D.muletillas.map((m, i) => `
    <tr data-mul="${i}">
      <td lang="pt-BR">${esc(m.pt)}</td>
      <td>${esc(m.es)}</td>
      <td lang="pt-BR" class="mul__ej">${esc(m.ej)}</td>
      <td><button type="button" class="say-btn" data-mul-say="${i}" aria-label="Escuchar: ${esc(m.pt)} ${esc(m.ej)}">${ICONO}</button></td>
    </tr>`).join("");
  $("#muletillasBody").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mul-say]"); if (!b) return;
    const m = D.muletillas[+b.dataset.mulSay];
    const tr = b.closest("tr");
    correr($("#muletillas"), async (tk) => {
      await sonar(tr, m.pt, tk);
      await esperar(350);
      await sonar(tr, m.ej, tk);
    });
  });

  /* Detener: botón y tecla Esc */
  document.addEventListener("click", (e) => { if (e.target.closest("[data-stop]")) detener(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && raizActiva) detener(); });
  window.addEventListener("pagehide", () => { if (synth) synth.cancel(); });

  /* ---------- Inicio ---------- */
  aplicarPrefs();
  pintarFiltros();
  pintarEscenas();
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
