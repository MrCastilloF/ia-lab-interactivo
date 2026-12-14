# 03 · Arquitecturas y topologías de sistemas de IA

> Diagramas SVG en [`docs/diagramas/`](../diagramas/). Esta página es el mapa de lectura.

## Topología 1 · Chat directo (la más simple)

```
Usuario ─▶ Tu app ─▶ API del LLM ─▶ Respuesta
```

Cuándo: prototipos, tareas sin datos privados ni acciones. Riesgo principal: alucinación sin fuentes y coste sin control. Empieza aquí, pero no te quedes aquí si hay datos.

![Topología chat directo](../diagramas/topologia-chat.svg)

## Topología 2 · RAG (datos privados + LLM)

```
Documentos ─▶ (offline) chunking → embeddings → índice vectorial
Pregunta ─▶ embedding ─▶ top-k fragmentos ─▶ prompt con contexto ─▶ LLM ─▶ respuesta con citas
```

Cuándo: responder sobre *tus* documentos con fuentes auditables. La pieza crítica no es el modelo: es chunking + recuperación + evaluación. Diagramas: [`rag.svg`](../diagramas/rag.svg) · Ejemplo: [`ejemplos/medio/02-rag-en-memoria.ts`](../../ejemplos/medio/02-rag-en-memoria.ts).

## Topología 3 · Agente con herramientas (el agente actúa)

```
Objetivo ─▶ LLM planifica ─▶ tool call ─▶ tu servidor valida+ejecuta ─▶ observación ─▶ (bucle)
```

Cuándo: la tarea requiere datos vivos o acciones (consultar, crear, buscar). Añade validación, límites de pasos y registro. Diagrama útil en la demo (pestaña *Flujos*) · Ejemplo: [`ejemplos/avanzado/01-agente-herramientas.ts`](../../ejemplos/avanzado/01-agente-herramientas.ts).

## Topología 4 · Agente + MCP (herramientas estandarizadas)

```
LLM/Cliente ──descubre tools (MCP)──▶ Servidor MCP ─▶ BD/APIs/sistemas internos
```

Cuándo: quieres reutilizar las mismas herramientas desde varios clientes (chat, IDE, otros agentes) sin reimplementar. Ejemplo conceptual: [`ejemplos/avanzado/02-mcp-conceptual.ts`](../../ejemplos/avanzado/02-mcp-conceptual.ts).

## Topología 5 · Multiagente con A2A (colaboración)

```
Orquestador A ──descubre (Agent Card)──▶ Agente B (viajes) ──MCP──▶ sus tools
      ◀────────────── resultado ───────────────┘
```

Cuándo: agentes especializados de distinto dominio/proveedor deben delegar. Ejemplo conceptual: [`ejemplos/avanzado/03-a2a-agentes.ts`](../../ejemplos/avanzado/03-a2a-agentes.ts).

## Topología 6 · Agente en sandbox seguro (código no confiable)

```
Orquestador (claves fuera) ─▶ Sandbox aislado (microVM/contenedor reforzado)
                               · sin credenciales · red deny-all · límites duros
                               · se destruye al terminar
```

Cuándo: el agente ejecuta código generado. Es la topología diferenciadora de la ruta experto: detalle completo en [`../04-ruta-experto/05-seguridad-y-sandboxes.md`](../04-ruta-experto/05-seguridad-y-sandboxes.md).

## Cómo elegir (árbol de decisión)

```
¿Necesita TUS datos? ──SÍ──▶ RAG (y evalúa recuperación)
        │NO
¿Necesita ACTUAR (tools)? ──SÍ──▶ Agente + validación ─▶ ¿varias tools reutilizables? ─Sí─▶ MCP
        │NO                                                  ¿otros agentes? ─Sí─▶ A2A
¿Ejecuta CÓDIGO generado? ──SÍ──▶ Sandbox (microVM si el riesgo lo exige)
        │NO todo lo anterior
   Chat directo + buen prompt (y mide)
```

## Infraestructura transversal (todas las topologías)

- **Observabilidad:** trazas de llamadas, coste por petición/token (sin claves visibles), latencia, errores.
- **Evaluación continua:** set de casos reales re-ejecutado en cada cambio (prompt, chunking, modelo).
- **Seguridad:** claves solo en servidor/CI · validación server-side · registro de acciones · aprobación humana en lo sensible.
- **CI/CD:** tests de ejemplos + revisión de seguridad en PRs (un agente puede colar una inyección SQL).

## Siguiente paso

[`04-ciclo-de-vida-y-github.md`](04-ciclo-de-vida-y-github.md) — del prototipo a producción con GitHub, Markdown y Node.
