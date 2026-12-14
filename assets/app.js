// ─────────────────────────────────────────────────────────────────────────────
// IA LAB · Lógica de la demo (vanilla JS: sin frameworks ni dependencias)
// Vistas: mapa SVG interactivo · conceptos · flujos (HTML) · laboratorios · docs
// ─────────────────────────────────────────────────────────────────────────────
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ══ Navegación por vistas ══════════════════════════════════════════════════ */
function showView(name) {
  document.querySelectorAll("section.view").forEach(v => v.classList.toggle("show", v.id === "view-" + name));
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("active", b.dataset.view === name));
}
$("#tabs").addEventListener("click", e => {
  const b = e.target.closest("button[data-view]");
  if (b) { showView(b.dataset.view); }
});
document.querySelectorAll("[data-goto]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); showView(a.dataset.goto);
  $("#tabs").scrollIntoView({ behavior: "smooth" });
}));

/* ══ Conceptos ══════════════════════════════════════════════════════════════ */
const LAB_FOR = { tokens: "tokens", embeddings: "busqueda", vectorial: "busqueda", rag: "busqueda", prompt: "prompts" };

function renderConceptos(filtro = "todos") {
  const grid = $("#conceptGrid");
  grid.innerHTML = CONCEPTOS
    .filter(c => filtro === "todos" || c.nivel === filtro)
    .map(c => `
      <article class="card" style="--c:${c.color}">
        <div class="pills"><span class="pill etapa">${esc(c.etapa)}</span><span class="pill nivel">Nivel ${esc(c.nivel)}</span></div>
        <h3>${esc(c.titulo)}</h3>
        <p>${esc(c.queEs)}</p>
        <pre>${esc(c.ejemplo)}</pre>
        <div class="ruta">🧭 <b>Ruta sugerida:</b> ${esc(c.ruta)}</div>
        ${LAB_FOR[c.id] ? `<a class="lab-link" href="#laboratorios" data-lab="${LAB_FOR[c.id]}">🧪 Probar en el laboratorio →</a>` : ""}
      </article>`).join("");
  grid.querySelectorAll("[data-lab]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault(); showView("laboratorios"); selectLab(a.dataset.lab);
    $("#tabs").scrollIntoView({ behavior: "smooth" });
  }));
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button[data-f]"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("active", x === b));
  renderConceptos(b.dataset.f);
});

/* ══ Mapa interactivo (SVG) ════════════════════════════════════════════════ */
// Posiciones (x,y) centradas en un lienzo 1140×560. Columnas = etapas del aprendizaje.
const POS = {
  tokens:    [105, 120], llm:       [105, 280], transformers: [105, 440],
  embeddings:[330, 120], vectorial: [330, 290],
  prompt:    [555, 470], rag:       [555, 300], finetuning:  [555, 120],
  agentes:   [780, 300], apis:      [780, 120],
  a2a:       [1005, 470], mcp:      [1005, 300], cicloidev:   [1005, 120],
  github:    [780, 470]
};
const EDGES = [
  ["tokens","llm"],["tokens","transformers"],["llm","transformers"],
  ["tokens","embeddings"],["embeddings","vectorial"],["vectorial","rag"],
  ["llm","rag"],["llm","prompt"],["prompt","agentes"],["rag","agentes"],
  ["finetuning","rag"],["transformers","embeddings"],
  ["agentes","mcp"],["agentes","a2a"],["mcp","a2a"],
  ["llm","apis"],["apis","agentes"],["apis","cicloidev"],
  ["cicloidev","github"],["github","rag"]
];
const W = 190, H = 56;
let selectedNode = "tokens";

function renderMap() {
  const svg = $("#mapaSvg");
  const byId = Object.fromEntries(CONCEPTOS.map(c => [c.id, c]));
  const neighbors = id => EDGES.flatMap(([a, b]) => a === id ? [b] : b === id ? [a] : []);
  const sel = new Set([selectedNode, ...neighbors(selectedNode)]);

  let out = "";
  // Flecha reutilizable
  out += `<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3b4f8a"/></marker>
          <marker id="arrHl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#ffd166"/></marker></defs>`;

  for (const [a, b] of EDGES) {
    const [x1, y1] = POS[a], [x2, y2] = POS[b];
    const hl = sel.has(a) && sel.has(b);
    const mx = (x1 + x2) / 2;
    out += `<path class="edge${hl ? " hl" : ""}" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" marker-end="url(#${hl ? "arrHl" : "arr"})"/>`;
  }

  for (const c of CONCEPTOS) {
    const [x, y] = POS[c.id];
    const isSel = c.id === selectedNode;
    const dim = !sel.has(c.id) ? 0.35 : 1;
    const CORTOS = {
      llm: "LLM", tokens: "Tokens", transformers: "Transformers",
      embeddings: "Embeddings", vectorial: "Búsqueda vectorial",
      rag: "RAG", prompt: "Prompt Engineering", finetuning: "Fine-tuning",
      agentes: "Agentes", a2a: "A2A", mcp: "MCP", apis: "APIs abiertas",
      cicloidev: "Ciclo de vida", github: "GitHub · Node.js"
    };
    const label = CORTOS[c.id] || c.titulo;
    out += `
    <g class="node" data-id="${c.id}" opacity="${dim}" tabindex="0" role="button" aria-label="${esc(c.titulo)}">
      <rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="13"
        fill="${isSel ? c.color : "#111c3a"}" stroke="${c.color}" stroke-width="${isSel ? 3 : 1.6}"/>
      <text x="${x}" y="${y + 1}" text-anchor="middle" fill="${isSel ? "#fff" : "#dbe6ff"}"
        font-size="15" font-weight="700" pointer-events="none">${esc(label)}</text>
      <text x="${x}" y="${y + 20}" text-anchor="middle" fill="${isSel ? "#eaf6ff" : "#7d90bb"}"
        font-size="11" pointer-events="none">${esc(c.etapa)} · ${esc(c.nivel)}</text>
    </g>`;
  }
  svg.innerHTML = out;

  svg.querySelectorAll(".node").forEach(n => {
    n.addEventListener("click", () => selectNode(n.dataset.id));
    n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectNode(n.dataset.id); } });
  });
  renderMapDetail(byId[selectedNode], neighbors(selectedNode).map(i => byId[i]));
}

function renderMapDetail(c, vecinos) {
  $("#mapDetail").innerHTML = `
    <h3 style="color:${c.color}">${esc(c.titulo)}</h3>
    <p style="color:var(--muted);margin:0 0 8px">${esc(c.queEs)}</p>
    <p style="margin:0">🧭 <b>Ruta:</b> ${esc(c.ruta)} &nbsp;·&nbsp; 🔗 <b>Conectado con:</b> ${
      vecinos.map(v => `<a href="#" data-node="${v.id}">${esc(v.titulo)}</a>`).join(", ") || "—"}</p>`;
  $("#mapDetail").querySelectorAll("[data-node]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault(); selectNode(a.dataset.node);
  }));
}
function selectNode(id) { selectedNode = id; renderMap(); }

/* ══ Laboratorios ══════════════════════════════════════════════════════════ */
let currentLab = "tokens";

function selectLab(id) {
  currentLab = id;
  const lab = LABORATORIOS[id];
  $("#labTabs").innerHTML = Object.entries(LABORATORIOS)
    .map(([k, v]) => `<button data-lab="${k}" class="${k === id ? "active" : ""}">${esc(v.titulo.replace("Laboratorio de ", "🧪 "))}</button>`).join("");
  $("#labTabs").querySelectorAll("button").forEach(b => b.addEventListener("click", () => selectLab(b.dataset.lab)));
  $("#labTitle").textContent = lab.titulo;
  $("#labDesc").textContent = lab.desc;
  const ta = $("#labInput");
  ta.placeholder = lab.placeholder;
  ta.value = "";
  runLab();
}
$("#labInput").addEventListener("input", runLab);

function runLab() {
  const text = $("#labInput").value;
  const out = $("#labOut");
  if (currentLab === "tokens") out.innerHTML = labTokens(text);
  else if (currentLab === "prompts") out.innerHTML = labPrompts(text);
  else out.innerHTML = labBusqueda(text);
}

/* — Tokens: estimador por palabras/puntuación + visualización de troceado — */
function labTokens(text) {
  const t = text.trim();
  if (!t) return `<h4>Escribe algo arriba ✍️</h4><p style="color:var(--muted);margin:0">Verás la estimación de tokens y cómo se trocearía aproximadamente.</p>`;
  // Troceado didáctico: palabras y signos como piezas, espacios pegados a la pieza anterior.
  const pieces = t.match(/\s*\S+?[\s.,;:!?¡¿"']|\s*\S+/g) || [t];
  const estimate = Math.max(1, Math.round(t.length / 3.8));
  const words = (t.match(/\S+/g) || []).length;
  const pct = Math.min(100, Math.round(estimate / 40 * 100));
  return `
    <h4>✂️ Estimación de tokens</h4>
    <div class="meter"><i style="width:${pct}%"></i></div>
    <div class="kv">
      <div><b>≈ ${estimate}</b><span>Tokens estimados</span></div>
      <div><b>${words}</b><span>Palabras</span></div>
      <div><b>${t.length}</b><span>Caracteres</span></div>
      <div><b>${(t.length / Math.max(1, words)).toFixed(1)}</b><span>Caracteres/palabra</span></div>
    </div>
    <p style="color:var(--dim);margin:14px 0 6px">Troceado aproximado (los tokenizadores reales varían):</p>
    <div class="tokenvis">${pieces.map((p, i) => `<span class="${i % 2 ? "env" : ""}">${esc(p.replace(/ /g, "␣"))}</span>`).join("")}</div>
    <p style="color:var(--dim);margin:10px 0 0;font-size:13px">💡 En español, ~1 token ≈ 3–4 caracteres. Los límites de contexto y el precio se miden en tokens.</p>`;
}

/* — Prompts: puntuación heurística de estructura — */
function labPrompts(text) {
  const t = text.trim();
  if (!t) return `<h4>Escribe tu prompt ✍️</h4><p style="color:var(--muted);margin:0">Puntuaremos su estructura: rol, contexto, tarea, restricciones y formato de salida.</p>`;
  const checks = [
    ["Rol asignado", /(^|\n)\s*(actúa|eres|como|act as|you are|rol|expert)/i.test(t)],
    ["Contexto aportado", /(contexto|datos|texto|documento|siguiendo|basado en|:)/i.test(t) && t.length > 80],
    ["Tarea clara", /(resume|explica|escribe|crea|lista|traduce|analiza|compara|genera|diseña)/i.test(t)],
    ["Restricciones", /(máximo|mínimo|no más de|exactamente|solo|evita|sin |palabras|viñetas)?/i.test(t) && /(máximo|mínimo|no más de|exactamente|evita|palabras|viñetas|frases)/i.test(t)],
    ["Formato de salida", /(formato|tabla|json|viñetas|párrafos|lista numerada|markdown)/i.test(t)]
  ];
  const ok = checks.filter(([, v]) => v).length;
  const pct = ok / checks.length * 100;
  const verdict = pct === 100 ? "Prompt sólido 💪" : pct >= 60 ? "Buen prompt, pulirlo más" : pct >= 40 ? "Prompt mejorable" : "Prompt muy vago";
  return `
    <h4>🎯 ${verdict} (${ok}/${checks.length})</h4>
    <div class="meter"><i style="width:${pct}%"></i></div>
    <ul style="margin:8px 0 0;padding-left:18px;color:var(--muted)">
      ${checks.map(([name, v]) => `<li>${v ? "✅" : "⬜"} ${name}</li>`).join("")}
    </ul>
    <p style="color:var(--dim);margin:10px 0 0;font-size:13px">💡 Estructura que funciona: <b>Rol + Contexto + Tarea + Restricciones + Formato</b>. Añade un ejemplo (few-shot) si el formato es crítico.</p>`;
}

/* — Búsqueda semántica local (pseudo-embeddings por palabras clave con sinónimos) — */
const CORPUS = [
  { texto: "Para dormir mejor: mantén un horario fijo, evita pantallas 1 h antes y la habitación fresca y oscura.", tags: ["dormir", "sueño", "descansar", "insomnio", "noche", "cansancio"] },
  { texto: "Despliegue en GitHub Pages: sube el repo, activa Pages desde la rama main y la demo queda en *.github.io.", tags: ["desplegar", "publicar", "pages", "github", "hosting", "web", "deploy"] },
  { texto: "Receta de sopa de verduras: sofríe cebolla, añade zanahoria, patata y caldo; hierve 25 minutos.", tags: ["cocinar", "receta", "sopa", "verduras", "comida", "caldo"] },
  { texto: "Un embedding es un vector de números que representa el significado de un texto; textos parecidos quedan cerca.", tags: ["embedding", "vector", "significado", "texto", "espacio", "similitud"] },
  { texto: "RAG combina recuperación de documentos con un LLM: busca fragmentos relevantes y el modelo responde con ese contexto.", tags: ["rag", "recuperar", "documentos", "contexto", "llm", "generación"] },
  { texto: "Los agentes usan herramientas (APIs, funciones) en un bucle: planifican, actúan, observan el resultado y repiten.", tags: ["agente", "herramientas", "tools", "bucle", "planifica", "apis"] },
  { texto: "Fine-tuning ajusta los pesos de un modelo con datos propios; suele ser posterior a prompt engineering y RAG.", tags: ["finetuning", "ajustar", "pesos", "modelo", "datos", "entrenar"] },
  { texto: "A2A es el protocolo abierto para que agentes de distintos proveedores se descubran con Agent Cards y colaboren con tareas.", tags: ["a2a", "agentes", "protocolo", "agent card", "descubrir", "colaborar"] },
  { texto: "MCP estandariza cómo un modelo accede a herramientas y datos externos mediante servidores MCP.", tags: ["mcp", "servidor", "herramientas", "modelo", "protocolo", "anthropic"] },
  { texto: "La atención del Transformer permite que cada token tenga en cuenta a los demás para interpretar el contexto.", tags: ["transformer", "atención", "tokens", "contexto", "arquitectura"] }
];
const SINONIMOS = {
  "descansar": ["dormir", "sueño"], "dormir": ["sueño", "descansar"], "insomnio": ["dormir"],
  "subir": ["desplegar", "publicar"], "publicar": ["desplegar"], "alojar": ["hosting", "pages"],
  "cavar": ["cocinar"], "hornear": ["cocinar", "receta"], "ingredientes": ["receta"],
  "parecidos": ["similar", "significado"], "significado": ["semántica", "parecidos"],
  "buscar": ["recuperar", "búsqueda"], "preguntar": ["consulta", "pregunta"],
  "hablar": ["colaborar", "mensajes"], "conectar": ["protocolo", "apis"],
  "enseñar": ["entrenar"], "aprender": ["entrenar", "fine-tuning"]
};

function labBusqueda(text) {
  const q = text.trim().toLowerCase();
  if (!q) return `<h4>Pregunta algo ✍️</h4><p style="color:var(--muted);margin:0">Prueba: «¿cómo duermo mejor?», «publicar mi web», «receta caliente». Busca por significado, no por coincidencia exacta.</p>`;
  const qTokens = q.split(/[^a-záéíóúñ]+/i).filter(Boolean);
  const expanded = new Set(qTokens);
  qTokens.forEach(w => (SINONIMOS[w] || []).forEach(s => expanded.add(s)));

  const scored = CORPUS.map(d => {
    let score = 0;
    d.tags.forEach(tag => { if (expanded.has(tag)) score += 2; });
    if (qTokens.some(w => d.texto.toLowerCase().includes(w))) score += 1;
    return { texto: d.texto, score: Math.min(98, score * 14) };
  }).filter(d => d.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  if (!scored.length)
    return `<h4>🔍 Sin resultados claros</h4><p style="color:var(--muted);margin:0">El corpus local es pequeño. Prueba con «dormir», «desplegar», «sopa», «agentes»… En un RAG real, aquí irían tus embeddings.</p>`;

  return `
    <h4>🔍 Fragmentos más relevantes (top-${scored.length})</h4>
    <ul class="hits">${scored.map(d => `
      <li><span class="score">${d.score}% similitud</span><br>${esc(d.texto)}</li>`).join("")}</ul>
    <p style="color:var(--dim);margin:10px 0 0;font-size:13px">💡 Esto es una búsqueda léxica con sinónimos (didáctica). Un sistema real vectoriza con un modelo de embeddings y busca vecinos por distancia.</p>`;
}

/* ══ Tabla de docs ══════════════════════════════════════════════════════════ */
$("#docsTable").innerHTML = DOCS_INDEX.map(d => `
  <tr><td><a href="${esc(d.ruta)}" target="_blank" rel="noopener">${esc(d.titulo)}</a></td>
      <td class="mono" style="color:var(--dim);font-size:13px">${esc(d.ruta)}</td></tr>`).join("");

/* ══ Diagramas inline (pestaña Flujos) ════════════════════════════════════ */
document.querySelectorAll("[data-diagrama]").forEach(el => {
  const svg = window.DIAGRAMAS?.[el.dataset.diagrama];
  if (svg) el.innerHTML = svg;
});

/* ══ Arranque ══════════════════════════════════════════════════════════════ */
renderConceptos();
renderMap();
selectLab("tokens");
