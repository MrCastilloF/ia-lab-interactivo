// ─────────────────────────────────────────────────────────────────────────────
// IA LAB · Datos de conceptos (fuente única de verdad para la demo)
// Cada concepto: definición concisa, "qué rompe en la práctica", ejemplo y ruta.
// El mismo contenido se desarrolla en docs/ (Markdown) para GitHub.
// ─────────────────────────────────────────────────────────────────────────────

window.CONCEPTOS = [
  {
    id: "llm", nivel: "básico", etapa: "Fundamentos", titulo: "LLM (Large Language Model)",
    queEs: "Un modelo de lenguaje entrenado con miles de millones de parámetros para predecir el siguiente token dado el contexto anterior. De esa sola tarea emergen traducción, resumen, código y razonamiento.",
    ejemplo: "// Un LLM no «sabe»: predice. Por eso el contexto importa tanto.\n// prompt → tokens → modelo → siguiente token (en bucle) → texto",
    ruta: "Tokens → Transformers → Prompt Engineering → RAG",
    color: "#7c5cff"
  },
  {
    id: "tokens", nivel: "básico", etapa: "Fundamentos", titulo: "Tokens y tokenización",
    queEs: "El texto se trocea en unidades (tokens) que el modelo procesa. La cuota de un proveedor y el límite de contexto se miden en tokens, no en caracteres ni palabras.",
    ejemplo: "// «Hola, ¿cómo estás hoy?» ≈ 6–8 tokens según el tokenizador.\n// Prueba en el laboratorio: escribe y cuenta tokens aproximados.",
    ruta: "LLM → Embeddings → Prompt Engineering",
    color: "#7c5cff"
  },
  {
    id: "transformers", nivel: "medio", etapa: "Fundamentos", titulo: "Transformers y atención",
    queEs: "Arquitectura (2017, «Attention Is All You Need») basada en el mecanismo de atención: cada token pondera qué otros tokens son relevantes para interpretarse. Es la base de los LLM modernos.",
    ejemplo: "// Atención: «el animal no cruzó la calle porque estaba cansado»\n// → «estaba» atiende más a «animal» que a «calle».",
    ruta: "Tokens → Embeddings → LLMs",
    color: "#38bdf8"
  },
  {
    id: "embeddings", nivel: "básico", etapa: "Fundamentos", titulo: "Embeddings",
    queEs: "Vectores de números que representan el significado de un texto. Textos parecidos quedan cerca en el espacio vectorial; esa cercanía se mide con similitud coseno.",
    ejemplo: "// \"gato\" ≈ [0.21, -0.44, 0.87, …]\n// \"felino\" ≈ [0.19, -0.41, 0.83, …]  → distancia pequeña",
    ruta: "Tokens → Búsqueda vectorial → RAG",
    color: "#34d399"
  },
  {
    id: "vectorial", nivel: "medio", etapa: "Fundamentos", titulo: "Búsqueda vectorial",
    queEs: "Recuperar los vectores más cercanos a una consulta dentro de una colección grande. En la práctica se usan índices aproximados (ANN) como HNSW o IVF para no comparar contra todo.",
    ejemplo: "// 1) vectoriza la pregunta  2) busca k vecinos más cercanos\n// 3) devuelve esos fragmentos como contexto al LLM",
    ruta: "Embeddings → RAG → Agentes",
    color: "#34d399"
  },
  {
    id: "rag", nivel: "medio", etapa: "Construcción", titulo: "RAG (Retrieval-Augmented Generation)",
    queEs: "Patrón que combina recuperación de documentos con generación: se buscan fragmentos relevantes de TUS datos y se le dan al LLM como contexto antes de responder. Reduce invenciones y habilita datos privados.",
    ejemplo: "// indexar documentos → recuperar top-k → prompt con contexto\n// → el modelo responde citando las fuentes del contexto.",
    ruta: "Embeddings → Vectorial → Evaluación",
    color: "#f59e0b"
  },
  {
    id: "prompt", nivel: "básico", etapa: "Construcción", titulo: "Prompt Engineering",
    queEs: "Diseñar instrucciones claras para obtener salidas útiles y repetibles: rol, contexto, tarea, restricciones, formato de salida y ejemplos (few-shot).",
    ejemplo: "// ESTRUCTURA: Rol + Contexto + Tarea + Restricciones\n// + Formato de salida + Ejemplo(s). Prueba variantes en el lab.",
    ruta: "Tokens → LLM → Agentes",
    color: "#f472b6"
  },
  {
    id: "finetuning", nivel: "medio", etapa: "Construcción", titulo: "Fine-tuning",
    queEs: "Ajustar los pesos de un modelo ya entrenado con datos específicos para que adopte un estilo, formato o dominio. Útil cuando el comportamiento debe ser consistente; caro de mantener frente a RAG.",
    ejemplo: "// Regla práctica: primero prompt → luego RAG →\n// solo si el formato/estilo falla, considera fine-tuning.",
    ruta: "LLM → RAG → Evaluación",
    color: "#fb923c"
  },
  {
    id: "agentes", nivel: "avanzado", etapa: "Construcción", titulo: "Agentes de IA",
    queEs: "Un LLM conectado a herramientas (APIs, bases de datos, código) que decide qué hacer, observa el resultado y repite hasta cumplir un objetivo. El bucle percibir→decidir→actuar es el núcleo.",
    ejemplo: "// while(objetivo no cumplido){ plan → herramienta → observar }\n// (ver ejemplos/avanzado/01-agente-herramientas.ts)",
    ruta: "Prompt → Tools → Evaluación",
    color: "#a78bfa"
  },
  {
    id: "a2a", nivel: "avanzado", etapa: "Sistemas", titulo: "Protocolo A2A (Agent2Agent)",
    queEs: "Protocolo abierto lanzado por Google en 2025 para que agentes de distintos proveedores se descubran y colaboren: Agent Card (tarjeta de capacidades), mensajes, tareas y streaming sobre HTTP/JSON-RPC.",
    ejemplo: "// Agent A descubre la Agent Card de B → envía una tarea\n// → B ejecuta con sus herramientas → devuelve el resultado.",
    ruta: "Agentes → APIs abiertas → MCP",
    color: "#22d3ee"
  },
  {
    id: "mcp", nivel: "avanzado", etapa: "Sistemas", titulo: "MCP (Model Context Protocol)",
    queEs: "Protocolo abierto de Anthropic (2024) para conectar modelos con herramientas y datos mediante servidores MCP: el cliente descubre tools/recursos/prompts y los expone al modelo de forma uniforme.",
    ejemplo: "// Servidor MCP publica tools → cliente las lista →\n// el LLM las invoca → el servidor ejecuta y devuelve.",
    ruta: "Agentes → A2A → APIs",
    color: "#22d3ee"
  },
  {
    id: "apis", nivel: "básico", etapa: "Sistemas", titulo: "APIs abiertas y proveedores",
    queEs: "Los modelos se acceden normalmente vía HTTP por proveedores (OpenAI, Anthropic, Google…) o modelos abiertos que puedes autoalojar. La interfaz común: mensajes (system/user/assistant), streaming y parámetros de generación.",
    ejemplo: "// POST /v1/chat/completions {model, messages, temperature}\n// Intercambia el proveedor sin reescribir tu lógica.",
    ruta: "LLM → Agentes → Despliegue",
    color: "#94a3b8"
  },
  {
    id: "cicloidev", nivel: "básico", etapa: "Sistemas", titulo: "Ciclo de vida del desarrollo con IA",
    queEs: "Definir el problema → datos → prototipo → evaluación → despliegue → observabilidad y mejora continua. La evaluación con casos reales es lo que separa un demo de un producto.",
    ejemplo: "// Sin evaluación no hay mejora: casos de prueba + métricas\n// (precisión, latencia, coste por petición) desde el día 1.",
    ruta: "Prompt → RAG → Evaluación (ver docs)",
    color: "#94a3b8"
  },
  {
    id: "github", nivel: "básico", etapa: "Herramientas", titulo: "GitHub, Markdown y Node.js",
    queEs: "El flujo de trabajo del proyecto: Git/GitHub para versionar, Markdown para la documentación, Node.js + TypeScript para los ejemplos y GitHub Pages para publicar la demo sin backend.",
    ejemplo: "$ git clone … && node ejemplos/basico/01-hola-llm.ts\n// Sin npm install: Node 22+ ejecuta TypeScript directamente.",
    ruta: "Todo el proyecto → Publicación en Pages",
    color: "#94a3b8"
  }
];

window.LABORATORIOS = {
  tokens: {
    titulo: "Laboratorio de tokens",
    desc: "Escribe y estima tokens. Regla aproximada en español: ~1 token ≈ 3–4 caracteres (varía por tokenizador).",
    placeholder: "Escribe una frase, por ejemplo: El zorro marrón rápido salta sobre el perro perezoso."
  },
  prompts: {
    titulo: "Laboratorio de prompts",
    desc: "Compara un prompt vago con uno estructurado. Observa cómo cambian la especificidad y el formato.",
    placeholder: "Tu tarea… por ejemplo: «resume» (vago) vs «Resume en máximo 3 viñetas de 15 palabras el siguiente texto…» (estructurado)."
  },
  busqueda: {
    titulo: "Laboratorio de búsqueda semántica",
    desc: "Busca por significado, no por palabras exactas. Los vectores aquí son pseudo-embeddings locales (sin API): cuentan solapes de significado aproximado.",
    placeholder: "Pregunta, por ejemplo: ¿cómo duermo mejor? · pasos para desplegar · receta de sopa"
  }
};

window.DOCS_INDEX = [
  { ruta: "docs/01-fundamentos/01-llms-y-tokens.md", titulo: "LLMs y tokens" },
  { ruta: "docs/01-fundamentos/02-transformers-y-atencion.md", titulo: "Transformers y atención" },
  { ruta: "docs/01-fundamentos/03-embeddings-y-busqueda-vectorial.md", titulo: "Embeddings y búsqueda vectorial" },
  { ruta: "docs/02-construccion/01-prompt-engineering.md", titulo: "Prompt engineering" },
  { ruta: "docs/02-construccion/02-rag.md", titulo: "RAG" },
  { ruta: "docs/02-construccion/03-fine-tuning.md", titulo: "Fine-tuning" },
  { ruta: "docs/02-construccion/04-agentes-y-herramientas.md", titulo: "Agentes y herramientas" },
  { ruta: "docs/03-sistemas/01-apis-abiertas.md", titulo: "APIs abiertas" },
  { ruta: "docs/03-sistemas/02-a2a-y-mcp.md", titulo: "A2A y MCP" },
  { ruta: "docs/03-sistemas/03-arquitecturas-y-topologias.md", titulo: "Arquitecturas y topologías" },
  { ruta: "docs/03-sistemas/04-ciclo-de-vida-y-github.md", titulo: "Ciclo de vida + GitHub/Node" }
];
