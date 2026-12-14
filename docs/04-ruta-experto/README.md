# Ruta Experto IA Agéntica — de arquitecto cloud/seguridad a arquitecto de IA

> **Perfil de partida:** arquitecto de preventa Cloud y Ciberseguridad (Fortinet, AWS, Azure, Alibaba Cloud).
> **Posicionamiento objetivo:** *«Arquitecto de soluciones que diseña e implementa agentes de IA empresariales seguros, aislados y desplegables en multicloud».*
> **Horizonte:** 12 meses en 4 fases, con entregables públicos en GitHub.
>
> Esta ruta integra el anexo personal `Estrategia_Experto_IA.md` con el contenido técnico de este repositorio: cada fase indica qué estudiar aquí, qué construir allá y cómo medirlo. No inventa certificaciones ni precios: se verifican en las webs oficiales.

---

## 1 · Diagnóstico: ventajas y brechas

### Ventajas competitivas (el diferenciador)

- **Multicloud + redes:** AWS, Azure, Alibaba; SD-WAN, Wi-Fi, routing, switching.
- **Seguridad (Fortinet):** casi todos construyen agentes; pocos saben asegurarlos. Esa escasez es el nicho.
- **Preventa:** RFP/RFI, BOM, presentaciones ejecutivas, análisis de requisitos.
- **Entrenamiento continuo:** uso diario de asistentes de IA.

### Brechas prioritarias (de `Skills.md` + anexo)

| Skill requerida | Nivel estimado | Prioridad | Se cubre en este repo |
|---|---|---|---|
| Desarrollo asistido por IA (AI-first) | Medio | Alta | Flujo de ejemplos versionados + CI |
| GenAI / Agentic AI: MCP, RAG, LLMs | Bajo-Medio | Crítica | `docs/01–03` + ejemplos medio/avanzado |
| A2A, agentes, fine-tuning, embeddings/búsqueda vectorial | Bajo | Alta | `docs/02,03` + ejemplos avanzados |
| POO, patrones, S.O.L.I.D., código limpio, pruebas | Bajo-Medio | Alta | Patrones en ejemplos (proveedor/tool/MCP) |
| BD relacionales y NoSQL | Medio | Media | Tema de profundización (Fase 2) |
| CI/CD (GitHub Actions, Azure DevOps) | Medio | Alta | Workflow de este repo (`.github/workflows/`) |
| Docker (y luego Kubernetes/microVMs) | Medio | Alta | Tema de profundización (Fase 4) |
| Azure OpenAI / proveedores LLM | Bajo-Medio | Alta | `docs/03-sistemas/01-apis-abiertas.md` |
| GraphQL, React/Node.js | Bajo | Media | Node/TS de este repo; React opcional |
| Orquestación (Step Functions, Temporal) | Bajo | Media | Tema de profundización (Fase 3) |

## 2 · Tendencia de mercado a aprovechar: infraestructura segura para agentes

El anexo recoge la tesis del video *IA_el nuevo negocio*: si cualquiera puede generar software con IA, el SaaS genérico pierde peso y el valor se desplaza a la **infraestructura que ejecuta agentes con seguridad**: sandboxes aislados en la nube donde un agente escribe código, instala paquetes y ejecuta comandos sin tocar la máquina del usuario.

Discriminadores técnicos verificables (sin cifras inventadas):

- **Docker vs microVM:** Docker comparte el kernel con el host (aislamiento de contenedor); las **microVMs** (p. ej. Firecracker, tecnología abierta de AWS usada por diversas plataformas) aíslan con una VM ligera y arranque rápido — preferibles al ejecutar código generado por un modelo.
- **Plataformas citadas públicamente:** E2B, Daytona, Modal, sandboxes de Vercel y Cloudflare (verifica planes y disponibilidad vigentes; los productos cambian — caso InForce/Instabox en el video).
- **Modelo de coste:** un agente pasa gran parte del tiempo **esperando al modelo**; cobrar CPU/memoria permanente vs solo uso real cambia radicalmente la factura. Diseña pensando en ese ciclo de vida.

👉 **Conclusión estratégica:** tu perfil (nube + redes + seguridad) encaja con *infraestructura segura para agentes*. Por eso este repo incluye [`05-seguridad-y-sandboxes.md`](05-seguridad-y-sandboxes.md).

## 3 · Hoja de ruta 12 meses (4 fases con entregables)

### Fase 1 (meses 1–2) · Fundamentos de ingeniería de IA
- **Estudiar aquí:** `docs/01-fundamentos/*`, `docs/02-construccion/01-prompt-engineering.md`.
- **Construir:** chatbot/agent CLI con tool calling y pruebas. *Este repo ya trae la base:* `ejemplos/basico/*` + `ejemplos/medio/03-cliente-api.ts` (añade tu proveedor).
- **Entregable público:** repositorio limpio con README, ejemplos ejecutables y test mínimo.

### Fase 2 (meses 3–4) · RAG y datos
- **Estudiar aquí:** `docs/01-fundamentos/03-embeddings-y-busqueda-vectorial.md`, `docs/02-construccion/02-rag.md`.
- **Construir:** RAG sobre documentación técnica (p. ej. Fortinet) con **evaluación** (fidelidad, relevancia, recall; marcos tipo RAGAS o equivalente) y tablero simple.
- **Entregable:** RAG evaluado con métricas publicadas en el README.

### Fase 3 (meses 5–7) · Agentes, MCP y A2A
- **Estudiar aquí:** `docs/02-construccion/04-agentes-y-herramientas.md`, `docs/03-sistemas/02-a2a-y-mcp.md`.
- **Construir:** servidor MCP propio (logs/inventario), sistema multiagente de preventa (lee un RFP → requisitos → BOM preliminar) con revisión humana; workflows largos con Step Functions/Temporal donde aplique.
- **Entregable:** MCP + agente de preventa funcionando, con humano en el bucle.

### Fase 4 (meses 8–12) · Producción, seguridad y especialización
- **Estudiar aquí:** [`05-seguridad-y-sandboxes.md`](05-seguridad-y-sandboxes.md), `docs/03-sistemas/03-arquitecturas-y-topologias.md`.
- **Construir:** agentes en sandboxes aislados con políticas de red, límites y auditoría; despliegue en Kubernetes/OpenShift; observabilidad (trazas, coste por token, evaluación continua); CI/CD con revisión de seguridad en cada PR.
- **Entregable estrella:** plataforma de sandboxes seguros para agentes.

## 4 · Método y rutina semanal (resumen accionable)

**Principios:** proyecto primero · práctica deliberada anotando errores · repaso espaciado (1/7/30 días) · enseñar lo aprendido · medir siempre.

| Bloque | h/semana | Contenido |
|---|---|---|
| Teoría dirigida | 2 | Documentación oficial, papers, cursos |
| Laboratorio práctico | 4–5 | Código, despliegues, experimentos |
| Proyecto de portafolio | 3 | Entregable de la fase |
| Revisión y documentación | 1 | Notas, diagramas, README |
| Networking y contenido | 1 | Comunidad, publicación |

**Uso inteligente de la IA para aprender:** exámenes autoimpuestos con corrección de la IA · modo «revisor» (escribes tú primero) · ejemplos de tus casos de preventa · nunca aceptar código que no puedas explicar línea a línea.

## 5 · Certificaciones (verificar siempre en el sitio oficial)

| Prioridad | Área | Ejemplos a verificar |
|---|---|---|
| 1 | IA en Azure | Microsoft AI-102 o equivalente vigente |
| 2 | IA en AWS | AWS AI Practitioner → ML/GenAI profesional |
| 3 | Contenedores | CKA / CKAD (Kubernetes) |
| 4 | Seguridad | Fortinet NSE avanzado + formación en seguridad de IA |
| 5 | DevOps | Azure DevOps (AZ-400) o equivalente |

Regla del anexo: *una certificación solo vale si la acompaña un proyecto en el portafolio*.

## 6 · Portafolio (los 4 proyectos que cuentan la historia)

1. **Chatbot con herramientas** (Fase 1) — base técnica.
2. **RAG técnico con evaluación** (Fase 2) — rigor.
3. **Servidor MCP + agente de preventa** (Fase 3) — conexión con tu trabajo real.
4. **Plataforma de sandboxes seguros** (Fase 4) — diferenciador.

Por proyecto: repo limpio · README ES/EN · diagrama · pruebas · CI/CD · artículo de lecciones.

## 7 · KPIs a 12 meses y riesgos

**KPIs:** 4 proyectos de portafolio · 2–3 certificaciones · 24+ publicaciones · 2+ servidores MCP/agentes en uso real · 15+ conversaciones con expertos/reclutadores · 400+ h de laboratorio. Revisión mensual/trimestral.

**Riesgos → mitigación:** dispersión (stack base fijo: un lenguaje, contenedores, un cloud principal) · herramientas que desaparecen (aprender conceptos, no solo productos) · código de IA sin entender (revisión + pruebas obligatorias) · costes (planes gratuitos y apagar recursos) · agotamiento (rutina sostenible).

## 8 · Primeros 30 días (arranque inmediato con este repo)

| Semana | Acción | Con este repo |
|---|---|---|
| 1 | Entorno y primer agente con tools | `node ejemplos/avanzado/01-agente-herramientas.ts` + clona y corre todo |
| 2 | Pruebas, salidas estructuradas, errores; publicar en GitHub | Sigue [`../03-sistemas/04-ciclo-de-vida-y-github.md`](../03-sistemas/04-ciclo-de-vida-y-github.md) |
| 3 | Embeddings y RAG mínimo sobre un PDF técnico | `ejemplos/medio/02-rag-en-memoria.ts` como plantilla |
| 4 | Primera cuenta gratuita de sandbox (E2B/Daytona/Modal…) y agente ejecutándose | Lee [`05-seguridad-y-sandboxes.md`](05-seguridad-y-sandboxes.md) antes de ejecutar código de modelo |

---

**Marca profesional sugerida:** titular tipo «Arquitecto de IA Agéntica y Cloud Seguro», una publicación semanal de lo construido, pines de GitHub con los 4 proyectos, inglés técnico 2×/semana e historias STAR con métricas.

*Documento derivado del anexo personal `Estrategia_Experto_IA.md`. Ajusta plazos según disponibilidad real.*
