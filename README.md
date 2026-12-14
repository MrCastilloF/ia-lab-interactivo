# 🧠 IA Lab Interactivo — Domina la IA, visual y rápido

Laboratorio **autocontenido y sin backend** para estudiar y dominar los conceptos esenciales de la IA moderna:
LLMs, tokens, transformers, embeddings, búsqueda vectorial, RAG, fine-tuning, prompt engineering, agentes,
protocolos **MCP** y **A2A**, APIs de proveedores, ciclo de vida del desarrollo con IA — y la ruta experta de
cloud/seguridad hacia la **infraestructura segura para agentes** (sandboxes/microVMs).

**Demo en línea:** una vez publicado en GitHub Pages (ver [`GUIA_PUBLICACION.md`](GUIA_PUBLICACION.md)), la URL será
`https://<tu-usuario>.github.io/ia-lab-interactivo/` · **Sin claves API, sin servidores, sin costes.**

👉 [Abrir la demo localmente](#-cómo-ejecutar-la-demo) abriendo `index.html` o con un servidor estático (abajo).

---

## 🚀 Cómo ejecutar la demo

### Opción 1 — Doble clic (Windows)
Abre `index.html` directamente en tu navegador. Nada que instalar.

### Opción 2 — Servidor local (recomendado)
```powershell
# PowerShell (sin dependencias)
# …o cualquier servidor estático:
npx serve .            # si tienes Node y quieres servir en local hot-reload básico
# Python:
python -m http.server 8080
```
Luego abre `http://localhost:8080/` (o `8000`).

### Opción 3 — GitHub Pages (pública)
Sigue [`GUIA_PUBLICACION.md`](GUIA_PUBLICACION.md): sube el repo y activa *Settings → Pages → GitHub Actions*.
El workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publica la raíz automáticamente en cada push a `main`.

---

## 🗺️ Cómo navegar el contenido

| Pestaña de la demo | Qué aprendes |
|---|---|
| **🗺️ Mapa** | 14 conceptos conectados. Haz clic en un nodo para ver definición y relaciones; sigue las rutas sugeridas. |
| **📚 Conceptos** | Definición concisa + mini-ejemplo + ruta, filtrable por nivel (básico/medio/avanzado). |
| **🔀 Flujos** | 4 topologías visuales: petición a un LLM, pipeline RAG, bucle de agente, colaboración A2A. |
| **🧪 Laboratorios** | 100 % locales: estima tokens, puntúa tu prompt, busca por significado en un mini-corpus. |
| **💻 Ejemplos y docs** | Los 9 ejemplos TS y la guía Markdown completa, con la ruta rápida de 30 minutos. |

La misma guía vive en Markdown en [`docs/`](docs/) (se renderiza preciosa en GitHub): empieza por
[`docs/01-fundamentos/01-llms-y-tokens.md`](docs/01-fundamentos/01-llms-y-tokens.md) y sigue el orden de carpetas.

---

## 💻 Ejemplos ejecutables (TypeScript, sin `npm install`)

Requiere **Node.js 22+** (ejecuta `.ts` directamente). Sin dependencias ni claves obligatorias:

```powershell
# 🟢 Básico — qué enseña / por qué importa
node ejemplos/basico/01-tokens.ts        # troceo y estimación de tokens → contexto y coste
node ejemplos/basico/02-similitud.ts     # embeddings y similitud coseno → buscar por significado
node ejemplos/basico/03-prompt.ts        # anatomía Rol+Contexto+Tarea+Restricciones+Formato

# 🟡 Medio — RAG y clientes reales
node ejemplos/medio/01-chunking.ts       # troceo con solape → calidad del RAG
node ejemplos/medio/02-rag-en-memoria.ts # pipeline RAG completo en local (sin API)
node ejemplos/medio/03-cliente-api.ts    # patrón ProveedorLLM (simulado sin clave;
                                         #   con $env:OPENAI_API_KEY llama al proveedor)

# 🔴 Avanzado — agentes, MCP, A2A
node ejemplos/avanzado/01-agente-herramientas.ts  # bucle decidir→actuar→observar
node ejemplos/avanzado/02-mcp-conceptual.ts       # servidor/cliente MCP (simulación fiel)
node ejemplos/avanzado/03-a2a-agentes.ts          # Agent Card → tarea → resultado (simulación)
```

---

## 📁 Estructura del repositorio

```
ia-lab-interactivo/
├── index.html                 # Demo navegable (GitHub Pages)
├── assets/
│   ├── estilos.css            # Diseño oscuro de alto impacto
│   ├── conceptos.js           # Datos de los 14 conceptos (fuente única de la demo)
│   └── app.js                 # Mapa SVG + laboratorios + navegación (vanilla JS)
├── docs/
│   ├── 01-fundamentos/        # LLMs/tokens · Transformers · Embeddings/búsqueda vectorial
│   ├── 02-construccion/       # Prompt engineering · RAG · Fine-tuning · Agentes
│   ├── 03-sistemas/           # APIs abiertas · A2A/MCP · Arquitecturas · Ciclo de vida+GitHub
│   ├── 04-ruta-experto/       # Ruta 12 meses (anexo) + Seguridad y sandboxes
│   └── diagramas/             # SVG: rag.svg · topologia-chat.svg
├── ejemplos/
│   ├── basico/  ├── medio/  └── avanzado/   # 9 programas TS ejecutables
├── .github/workflows/pages.yml
├── GUIA_PUBLICACION.md        # Publicar en GitHub y activar Pages paso a paso
└── README.md                  # Este archivo
```

---

## 🎓 Ruta experta integrada (anexo `Estrategia_Experto_IA.md`)

Posicionamiento: **arquitecto de IA agéntica empresarial segura, aislada y desplegable en multicloud** —
aprovechando nube + redes + seguridad (Fortinet) como diferenciador escaso. La ruta completa de 12 meses
(4 fases con entregables, KPIs, certificaciones a verificar y plan de 30 días) está en
[`docs/04-ruta-experto/README.md`](docs/04-ruta-experto/README.md), y el frente de seguridad/sandboxes (microVMs,
prompt injection, red deny-all, revisión en PRs) en
[`docs/04-ruta-experto/05-seguridad-y-sandboxes.md`](docs/04-ruta-experto/05-seguridad-y-sandboxes.md).

**Ruta rápida (30 min):** ① Lab de tokens → ② Mapa de conceptos → ③ `ejemplos/medio/02-rag-en-memoria.ts` → ④ `ejemplos/avanzado/01-agente-herramientas.ts`.

---

## ✅ Veracidad y alcance (qué NO inventa este proyecto)

- Solo capacidades y protocolos **públicos y verificables**: APIs tipo chat completions, MCP (Anthropic, 2024),
  A2A (Google 2025 → Linux Foundation), Transformers (2017), microVMs/Firecracker como categoría.
- Los **vectores, pseudo-embeddings y simulaciones** de los ejemplos están etiquetados como didácticos.
- **Sin cifras no seguras:** precios, nombres de planes y parámetros de APIs se omiten o se remiten a la
  documentación vigente del proveedor. Las estimaciones (tokens ≈ 3–4 caracteres) se marcan como aproximadas.
- La demo **nunca** envía tu texto a ningún servidor: todo se procesa en tu navegador.

## 🛠️ Herramientas y flujo de trabajo

Git + GitHub (versionado, PRs, Actions, Pages) · Markdown (documentación viva) · Node.js + TypeScript
(ejemplos y patrón de proveedor) · HTML/CSS/JS vanilla (demo sin framework ni build).

---

*Proyecto educativo autocontenido · Sin backend, sin claves, sin dependencias de pago · Hecho para aprender construyendo.*
