// Diagramas SVG inline para la pestaña "Flujos" (rag.svg / topologia-chat.svg
// viven en docs/diagramas/ para la guía Markdown; aquí van versiones embebidas
// que comparten el mismo diseño oscuro y no dependen de rutas relativas).
window.DIAGRAMAS = {
  rag: `<svg viewBox="0 0 980 340" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial,sans-serif" style="max-width:100%;height:auto" role="img" aria-label="Diagrama del pipeline RAG">
  <defs><marker id="darr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#7c5cff"/></marker></defs>
  <rect width="980" height="340" fill="#0b1224" rx="14"/>
  <text x="490" y="36" text-anchor="middle" fill="#e8eefc" font-size="19" font-weight="800">RAG · Retrieval-Augmented Generation</text>
  <text x="30" y="78" fill="#6f82ad" font-size="12" letter-spacing=".08em">FASE OFFLINE · INDEXAR (una vez)</text>
  <g><rect x="30" y="92" width="170" height="64" rx="12" fill="#111c3a" stroke="#f59e0b" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="115" y="120" text-anchor="middle">📄 Documentos</text><text fill="#9fb0d8" font-size="11.5" x="115" y="140" text-anchor="middle">PDF · MD · Web</text></g>
  <line x1="200" y1="124" x2="240" y2="124" stroke="#7c5cff" stroke-width="2.5" marker-end="url(#darr)"/>
  <g><rect x="244" y="92" width="170" height="64" rx="12" fill="#111c3a" stroke="#f59e0b" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="329" y="120" text-anchor="middle">✂️ Chunking</text><text fill="#9fb0d8" font-size="11.5" x="329" y="140" text-anchor="middle">300–800 tok + solape</text></g>
  <line x1="414" y1="124" x2="454" y2="124" stroke="#7c5cff" stroke-width="2.5" marker-end="url(#darr)"/>
  <g><rect x="458" y="92" width="180" height="64" rx="12" fill="#111c3a" stroke="#f59e0b" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="548" y="120" text-anchor="middle">🔢 Embeddings</text><text fill="#9fb0d8" font-size="11.5" x="548" y="140" text-anchor="middle">modelo de vectores</text></g>
  <line x1="638" y1="124" x2="678" y2="124" stroke="#7c5cff" stroke-width="2.5" marker-end="url(#darr)"/>
  <g><rect x="682" y="92" width="200" height="64" rx="12" fill="#111c3a" stroke="#38bdf8" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="782" y="120" text-anchor="middle">🗄️ Índice vectorial</text><text fill="#9fb0d8" font-size="11.5" x="782" y="140" text-anchor="middle">vectores + metadatos</text></g>
  <text x="30" y="206" fill="#6f82ad" font-size="12" letter-spacing=".08em">FASE ONLINE · CONSULTAR (cada pregunta)</text>
  <g><rect x="30" y="220" width="200" height="64" rx="12" fill="#111c3a" stroke="#38bdf8" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="130" y="248" text-anchor="middle">❓ Pregunta</text><text fill="#9fb0d8" font-size="11.5" x="130" y="268" text-anchor="middle">se vectoriza igual</text></g>
  <line x1="230" y1="252" x2="330" y2="252" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#darr)"/>
  <g><rect x="334" y="220" width="200" height="64" rx="12" fill="#111c3a" stroke="#38bdf8" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="434" y="248" text-anchor="middle">🔍 Top-k vecinos</text><text fill="#9fb0d8" font-size="11.5" x="434" y="268" text-anchor="middle">similitud coseno</text></g>
  <line x1="534" y1="252" x2="580" y2="252" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#darr)"/>
  <g><rect x="584" y="220" width="180" height="64" rx="12" fill="#111c3a" stroke="#22315e" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="674" y="248" text-anchor="middle">🧠 LLM + contexto</text><text fill="#9fb0d8" font-size="11.5" x="674" y="268" text-anchor="middle">responde con citas</text></g>
  <line x1="764" y1="252" x2="810" y2="252" stroke="#34d399" stroke-width="2.5" marker-end="url(#darr)"/>
  <g><rect x="814" y="220" width="140" height="64" rx="12" fill="#111c3a" stroke="#22315e" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="884" y="248" text-anchor="middle">✅ Respuesta</text><text fill="#9fb0d8" font-size="11.5" x="884" y="268" text-anchor="middle">con fuentes [1][2]</text></g>
  <path d="M782,156 L782,196 L434,196 L434,216" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#darr)"/>
  <text x="615" y="192" text-anchor="middle" fill="#9fb0d8" font-size="11.5">consulta el índice</text>
</svg>`,

  agente: `<svg viewBox="0 0 980 300" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial,sans-serif" style="max-width:100%;height:auto" role="img" aria-label="Diagrama del bucle de un agente con herramientas">
  <defs><marker id="aarr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#a78bfa"/></marker></defs>
  <rect width="980" height="300" fill="#0b1224" rx="14"/>
  <text x="490" y="36" text-anchor="middle" fill="#e8eefc" font-size="19" font-weight="800">Agente · bucle decidir → actuar → observar</text>
  <g><rect x="30" y="100" width="180" height="76" rx="12" fill="#111c3a" stroke="#22315e" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="120" y="132" text-anchor="middle">🎯 Objetivo</text><text fill="#9fb0d8" font-size="11.5" x="120" y="152" text-anchor="middle">«vuelo barato el viernes»</text></g>
  <line x1="210" y1="138" x2="290" y2="138" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#aarr)"/>
  <g><rect x="294" y="100" width="200" height="76" rx="12" fill="#111c3a" stroke="#a78bfa" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="394" y="132" text-anchor="middle">🤔 LLM planifica</text><text fill="#9fb0d8" font-size="11.5" x="394" y="152" text-anchor="middle">decide tool + argumentos</text></g>
  <line x1="494" y1="138" x2="574" y2="138" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#aarr)"/>
  <g><rect x="578" y="100" width="210" height="76" rx="12" fill="#111c3a" stroke="#22315e" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="683" y="132" text-anchor="middle">🛠️ Tool (tu servidor)</text><text fill="#9fb0d8" font-size="11.5" x="683" y="152" text-anchor="middle">valida → ejecuta → registra</text></g>
  <line x1="788" y1="138" x2="858" y2="138" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#aarr)"/>
  <g><rect x="862" y="100" width="90" height="76" rx="12" fill="#111c3a" stroke="#34d399" stroke-width="1.5"/><text fill="#e8eefc" font-size="15" font-weight="700" x="907" y="132" text-anchor="middle">👀 Observa</text><text fill="#9fb0d8" font-size="11.5" x="907" y="152" text-anchor="middle">resultado</text></g>
  <path d="M907,176 L907,226 L394,226 L394,180" fill="none" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#aarr)"/>
  <text x="650" y="218" text-anchor="middle" fill="#fcd9a0" font-size="12">¿objetivo cumplido? NO → repetir (con límite de pasos) · SÍ → terminar ✅</text>
  <text x="490" y="272" text-anchor="middle" fill="#6f82ad" font-size="12">Ejemplo ejecutable: ejemplos/avanzado/01-agente-herramientas.ts · MCP publica las tools · A2A conecta agentes</text>
</svg>`
};
