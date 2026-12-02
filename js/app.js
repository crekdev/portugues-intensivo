/* =========================================================
   Português em 16 semanas — lógica del sitio
   Renderiza el contenido de js/data.js y guarda el avance
   en localStorage (solo en este navegador).
   ========================================================= */
(function () {
  "use strict";

  const P = window.PROGRAMA;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const COLORES = { verde: "var(--mata)", azul: "var(--rio)", amarelo: "var(--ipe)", acai: "var(--acai)" };
  const faseDe = (id) => P.fases.find((f) => f.id === id);
  const videoDe = (id) => P.videos.find((v) => v.id === id);

  /* ---------- Almacenamiento seguro ---------- */
  const KEY = "pt16-avance-v1";
  const store = {
    read(k, fallback) {
      try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    write(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: el sitio sigue funcionando */ }
    },
    remove(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  let avance = store.read(KEY, {});

  /* ---------- Tema ---------- */
  const raiz = document.documentElement;
  const temaGuardado = store.read("pt16-tema", null);
  if (temaGuardado) raiz.setAttribute("data-theme", temaGuardado);
  $("#themeBtn").addEventListener("click", () => {
    const oscuroAhora = raiz.getAttribute("data-theme") === "dark" ||
      (!raiz.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const nuevo = oscuroAhora ? "light" : "dark";
    raiz.setAttribute("data-theme", nuevo);
    store.write("pt16-tema", nuevo);
  });

  /* ---------- Utilidades de avance ---------- */
  const tareasDeSemana = (s) => {
    const ids = s.tareas.map((_, i) => `w${s.n}t${i}`);
    if (s.evaluacion && P.evaluaciones[s.n]) P.evaluaciones[s.n].forEach((_, i) => ids.push(`e${s.n}i${i}`));
    return ids;
  };
  const pctSemana = (s) => {
    const ids = tareasDeSemana(s);
    const hechas = ids.filter((id) => avance[id]).length;
    return { hechas, total: ids.length };
  };

  /* ---------- Semana actual según fecha de inicio ---------- */
  function semanaActual() {
    const inicio = store.read("pt16-inicio", null);
    if (!inicio) return null;
    const d0 = new Date(inicio + "T00:00:00");
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const dias = Math.floor((hoy - d0) / 86400000);
    if (dias < 0) return { antes: Math.ceil(-dias) };
    const n = Math.floor(dias / 7) + 1;
    return n > 16 ? { despues: true } : { n, dia: (dias % 7) + 1 };
  }

  function pintarEstadoInicio() {
    const s = semanaActual();
    const out = $("#startStatus");
    if (!s) { out.textContent = "Elige una fecha para ver en qué semana vas."; return; }
    if (s.antes) out.textContent = `Empiezas en ${s.antes} ${s.antes === 1 ? "día" : "días"}. Mientras tanto, mira el primer video de pronunciación.`;
    else if (s.despues) out.textContent = "Terminaste las 16 semanas. Sigue con tu rutina de mantenimiento de 30 minutos diarios.";
    else {
      const sem = P.semanas[s.n - 1];
      out.innerHTML = `Vas en la <strong>semana ${s.n}, día ${s.dia}</strong>: ${esc(sem.titulo)}.`;
    }
  }

  /* ---------- Calendario del hero ---------- */
  function pintarCalendario() {
    const actual = semanaActual();
    $("#weekGrid").innerHTML = P.semanas.map((s) => {
      const { hechas, total } = pctSemana(s);
      const clases = ["cell", `cell--${s.fase}`];
      if (s.evaluacion) clases.push("cell--eval");
      if (total && hechas === total) clases.push("cell--done");
      if (actual && actual.n === s.n) clases.push("cell--now");
      const etiqueta = `Semana ${s.n}: ${s.titulo}${actual && actual.n === s.n ? " (semana actual)" : ""}`;
      return `<a class="${clases.join(" ")}" href="#semana-${s.n}" data-week="${s.n}" aria-label="${esc(etiqueta)}">
        <span class="cell__n">${s.n}</span><span class="cell__t">${esc(s.titulo)}</span></a>`;
    }).join("");

    $("#phaseLegend").innerHTML = P.fases.map((f) =>
      `<span class="legend__item"><span class="legend__dot" style="background:${COLORES[f.color]}"></span>${esc(f.nombre)} · ${esc(f.nivel)}</span>`
    ).join("") + `<span class="legend__item"><span class="legend__eval"></span>Evaluación</span>`;
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-week]");
    if (!link) return;
    const det = document.getElementById(`semana-${link.dataset.week}`);
    if (det) det.open = true;
  });

  /* ---------- Fecha de inicio ---------- */
  const inputFecha = $("#startDate");
  const fechaGuardada = store.read("pt16-inicio", null);
  if (fechaGuardada) inputFecha.value = fechaGuardada;
  inputFecha.addEventListener("change", () => {
    if (inputFecha.value) store.write("pt16-inicio", inputFecha.value); else store.remove("pt16-inicio");
    pintarEstadoInicio();
    pintarCalendario();
    abrirSemanaActual();
  });

  /* ---------- Rutina ---------- */
  const maxMin = Math.max(...P.rutina.semana.map((r) => r.min));
  $("#routine").innerHTML = P.rutina.semana.map((r) => `
    <li>
      <span class="routine__bloque">${esc(r.bloque)}</span>
      <span class="routine__min"><span class="routine__bar" style="width:${Math.round((r.min / maxMin) * 48)}px"></span>${r.min} min</span>
      <span>${esc(r.que)}</span>
    </li>`).join("");
  $("#weekend").innerHTML = `<div><b>Sábado</b>${esc(P.rutina.sabado)}</div><div><b>Domingo</b>${esc(P.rutina.domingo)}</div>`;

  /* ---------- Fases ---------- */
  $("#phases").innerHTML = P.fases.map((f) => `
    <article class="phase" style="--c:${COLORES[f.color]}">
      <h3>${esc(f.nombre)}</h3>
      <p class="phase__meta">Semanas ${esc(f.semanas)} · ${esc(f.nivel)}</p>
      <p>${esc(f.meta)}</p>
    </article>`).join("");

  /* ---------- Semanas ---------- */
  function pillsVideos(ids) {
    return ids.map((id) => {
      const v = videoDe(id);
      if (!v) return "";
      return `<a class="pill" href="#video-${esc(id)}" data-goto-video="${esc(id)}">▶ ${esc(v.titulo)}</a>`;
    }).join("");
  }

  function pintarSemanas() {
    $("#weeks").innerHTML = P.semanas.map((s) => {
      const f = faseDe(s.fase);
      const { hechas, total } = pctSemana(s);
      const tareas = s.tareas.map((t, i) => {
        const id = `w${s.n}t${i}`;
        return `<li><label><input type="checkbox" data-task="${id}" ${avance[id] ? "checked" : ""}><span>${esc(t)}</span></label></li>`;
      }).join("");
      const evalHtml = s.evaluacion && P.evaluaciones[s.n] ? `
        <div class="eval">
          <h4>Evaluación de la semana ${s.n}: ¿puedes hacer esto?</h4>
          <ul class="checklist">${P.evaluaciones[s.n].map((t, i) => {
            const id = `e${s.n}i${i}`;
            return `<li><label><input type="checkbox" data-task="${id}" ${avance[id] ? "checked" : ""}><span>${esc(t)}</span></label></li>`;
          }).join("")}</ul>
        </div>` : "";

      return `
      <details class="week" id="semana-${s.n}" style="--c:${COLORES[f.color]}">
        <summary>
          <span class="week__n">${s.n}</span>
          <span class="week__title">${esc(s.titulo)}<span class="week__sub">${esc(f.nombre)} · ${esc(f.nivel)}</span></span>
          <span class="week__pct ${hechas === total ? "week__pct--done" : ""}" data-pct="${s.n}">${hechas}/${total}</span>
        </summary>
        <div class="week__body">
          <dl>
            <div><dt>Objetivo</dt><dd>${esc(s.objetivo)}</dd></div>
            <div><dt>Gramática y lengua</dt><dd>${esc(s.gramatica)}</dd></div>
            <div><dt>Situaciones para practicar</dt><dd>${esc(s.situacion)}</dd></div>
            <div><dt>Escucha</dt><dd>${esc(s.escucha)}</dd></div>
            <div><dt>Lectura</dt><dd>${esc(s.lectura)}</dd></div>
            <div><dt>Videos de la semana</dt><dd class="week__links">${pillsVideos(s.videos)}</dd></div>
          </dl>
          <div>
            <p class="week__mission"><b>Misión de habla:</b> ${esc(s.mision)}</p>
            <ul class="checklist">${tareas}</ul>
            ${evalHtml}
          </div>
        </div>
      </details>`;
    }).join("");
  }

  function actualizarTotales() {
    let hechas = 0, total = 0;
    P.semanas.forEach((s) => {
      const r = pctSemana(s);
      hechas += r.hechas; total += r.total;
      const el = document.querySelector(`[data-pct="${s.n}"]`);
      if (el) { el.textContent = `${r.hechas}/${r.total}`; el.classList.toggle("week__pct--done", r.hechas === r.total); }
    });
    $("#totalBar").style.width = total ? `${(hechas / total) * 100}%` : "0";
    $("#totalText").textContent = `${hechas} de ${total} tareas completadas`;
  }

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-task]");
    if (!cb) return;
    if (cb.checked) avance[cb.dataset.task] = true; else delete avance[cb.dataset.task];
    store.write(KEY, avance);
    actualizarTotales();
    pintarCalendario();
  });

  $("#resetBtn").addEventListener("click", () => {
    if (!window.confirm("¿Borrar todas las tareas marcadas? La fecha de inicio se mantiene.")) return;
    avance = {};
    store.write(KEY, avance);
    pintarSemanas();
    actualizarTotales();
    pintarCalendario();
  });

  function abrirSemanaActual() {
    const s = semanaActual();
    if (s && s.n) { const d = document.getElementById(`semana-${s.n}`); if (d) d.open = true; }
  }

  /* ---------- Videos ---------- */
  const urlYoutube = (v) => v.lista
    ? `https://www.youtube.com/watch?v=${v.id}&list=${v.lista}`
    : `https://www.youtube.com/watch?v=${v.id}`;
  const urlEmbed = (v) => `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0${v.lista ? `&list=${v.lista}` : ""}`;

  const categorias = ["Todos", ...Array.from(new Set(P.videos.map((v) => v.cat)))];
  let filtro = "Todos";

  function pintarFiltros() {
    $("#videoFilters").innerHTML = categorias.map((c) =>
      `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${c === filtro}">${esc(c)}</button>`).join("");
  }

  function pintarVideos() {
    const lista = filtro === "Todos" ? P.videos : P.videos.filter((v) => v.cat === filtro);
    $("#videoGrid").innerHTML = lista.map((v) => `
      <article class="video" id="video-${esc(v.id)}">
        <div class="video__frame">
          <span class="video__badge">${esc(v.cat)}${v.lista ? " · playlist" : ""}</span>
          <button type="button" class="video__play" data-play="${esc(v.id)}" aria-label="Reproducir: ${esc(v.titulo)}">
            <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
          </button>
        </div>
        <div class="video__body">
          <h3>${esc(v.titulo)}</h3>
          <p class="video__meta">${esc(v.canal)} · Nivel ${esc(v.nivel)}</p>
          <p>${esc(v.nota)}</p>
          <a href="${urlYoutube(v)}" target="_blank" rel="noopener">Abrir en YouTube</a>
        </div>
      </article>`).join("");
  }

  $("#videoFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    filtro = b.dataset.cat;
    pintarFiltros();
    pintarVideos();
  });

  document.addEventListener("click", (e) => {
    const play = e.target.closest("[data-play]");
    if (play) {
      const v = videoDe(play.dataset.play);
      const iframe = document.createElement("iframe");
      iframe.src = urlEmbed(v);
      iframe.title = v.titulo;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      play.replaceWith(iframe);
      return;
    }
    const ir = e.target.closest("[data-goto-video]");
    if (ir) {
      // Si el filtro oculta el video, volver a "Todos"
      if (!document.getElementById(`video-${ir.dataset.gotoVideo}`)) {
        filtro = "Todos"; pintarFiltros(); pintarVideos();
      }
    }
  });

  /* ---------- Listas de enlaces ---------- */
  const item = (r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nombre)}</a>${r.nivel ? `<span class="lvl">${esc(r.nivel)}</span>` : ""}<p>${esc(r.que)}</p></li>`;
  $("#channels").innerHTML = P.canales.map(item).join("");
  $("#audio").innerHTML = P.audio.map(item).join("");
  $("#tools").innerHTML = P.herramientas.map(item).join("");

  /* ---------- Lecturas por nivel ---------- */
  const niveles = Object.keys(P.lecturas);
  let nivelActivo = niveles[0];
  function pintarLecturas() {
    $("#levelTabs").innerHTML = niveles.map((n) =>
      `<button type="button" class="tab" role="tab" id="tab-${n}" aria-selected="${n === nivelActivo}" tabindex="${n === nivelActivo ? 0 : -1}" data-level="${n}">${n}</button>`).join("");
    const panel = $("#readings");
    panel.setAttribute("aria-labelledby", `tab-${nivelActivo}`);
    panel.innerHTML = `<div class="readings">${P.lecturas[nivelActivo].map((l) => `
      <article class="reading">
        <span class="tag ${l.gratis ? "tag--free" : "tag--paid"}">${l.gratis ? "Gratis" : "Bajo costo"}</span>
        <h3>${esc(l.titulo)}</h3>
        <p class="reading__autor">${esc(l.autor)}</p>
        <p>${esc(l.que)}</p>
        <a href="${esc(l.url)}" target="_blank" rel="noopener">${l.gratis ? "Ir al recurso" : "Ver libro"}</a>
      </article>`).join("")}</div>`;
  }
  $("#levelTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-level]");
    if (!b) return;
    nivelActivo = b.dataset.level;
    pintarLecturas();
    $(`#tab-${nivelActivo}`).focus();
  });
  $("#levelTabs").addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const i = niveles.indexOf(nivelActivo);
    nivelActivo = niveles[(i + (e.key === "ArrowRight" ? 1 : niveles.length - 1)) % niveles.length];
    pintarLecturas();
    $(`#tab-${nivelActivo}`).focus();
  });

  /* ---------- Series ---------- */
  $("#seriesList").innerHTML = P.series.map((s) => `
    <article class="serie">
      <div><h3>${esc(s.titulo)}</h3><span class="serie__tipo">${esc(s.tipo)}</span></div>
      <p>${esc(s.que)}</p>
      <div class="serie__side">
        <span class="serie__lvl">Nivel ${esc(s.nivel)}</span>
        <span>Acento: ${esc(s.acento)}</span>
        <a href="#semana-${s.semana}" data-week="${s.semana}">Semana ${s.semana}</a>
        <a href="https://www.primevideo.com/search/?phrase=${encodeURIComponent(s.titulo)}" target="_blank" rel="noopener">Buscar en Prime Video</a>
      </div>
    </article>`).join("");

  /* ---------- Portuñol ---------- */
  $("#falseFriends").innerHTML = P.falsosAmigos.map((f) =>
    `<tr><td lang="pt-BR">${esc(f.pt)}</td><td>${esc(f.es)}</td><td>${esc(f.ojo)}</td></tr>`).join("");
  $("#rules").innerHTML = P.conversion.map((r) => `<li><b>${esc(r.regla)}</b>${esc(r.ej)}</li>`).join("");

  /* ---------- Consejos ---------- */
  $("#tips").innerHTML = P.consejos.map((c) => `<div class="tip"><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></div>`).join("");

  /* ---------- Inicio ---------- */
  pintarSemanas();
  actualizarTotales();
  pintarCalendario();
  pintarEstadoInicio();
  pintarFiltros();
  pintarVideos();
  pintarLecturas();
  abrirSemanaActual();
})();
