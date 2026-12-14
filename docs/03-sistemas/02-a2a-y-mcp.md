# 02 · Protocolos abiertos: MCP y A2A

> **Ruta de aprendizaje:** Agentes → A2A ⇄ MCP → APIs
> **Ejemplos ejecutables:** [`ejemplos/avanzado/02-mcp-conceptual.ts`](../../ejemplos/avanzado/02-mcp-conceptual.ts) · [`03-a2a-agentes.ts`](../../ejemplos/avanzado/03-a2a-agentes.ts)

## Definición concisa

Dos protocolos abiertos y **complementarios** (no competidores):

| | **MCP** (Model Context Protocol) | **A2A** (Agent2Agent) |
|---|---|---|
| Autor/año | Anthropic, nov. 2024 | Google, abr. 2025 → Linux Foundation |
| Conecta | **Un agente/cliente ↔ herramientas y datos** | **Agentes entre sí** (de proveedores distintos) |
| Pieza pública | Servidor MCP con *tools*, *resources*, *prompts* | **Agent Card** (capacidades, endpoint, skills) |
| Transporte típico | JSON-RPC 2.0 (stdio local / SSE-HTTP remoto según versión) | HTTP + JSON-RPC 2.0, streaming SSE |
| Analogía útil | «USB-C para herramientas» | «SMTP/HTTP para delegar entre agentes» |

## MCP en 10 líneas

1. Un **servidor MCP** publica herramientas con nombre, descripción y esquema de entrada (validado por el servidor).
2. Un **cliente MCP** (app de chat, IDE, tu agente) se conecta, hace *handshake* y descubre las tools (`tools/list`).
3. El LLM decide invocar una tool; el cliente la ejecuta contra el servidor (`tools/call`) y devuelve el resultado al modelo.
4. Los *recursos* exponen datos direccionables (p. ej. `inventario://resumen`) y los *prompts* plantillas reutilizables.

Implementaciones reales hoy: SDKs oficiales (Anthropic para Python/TypeScript, entre otros) y un ecosistema de servidores públicos. **La especificación evoluciona**: antes de implementar, lee la versión vigente en modelcontextprotocol.io y no copies de memoria nombres de métodos.

## A2A en 10 líneas

1. Cada agente publica una **Agent Card**: nombre, descripción, URL, proveedor, habilidades (*skills*), capacidades (streaming, notificaciones push) y esquemas de autenticación. Por convención se sirve en `/.well-known/agent.json`.
2. Otro agente la **descubre**, evalúa si le sirve y le envía **tareas** (*tasks*) con mensajes.
3. La tarea tiene ciclo de vida: enviada → trabajando → completada/fallida (con estados intermedios según la versión de la especificación).
4. El agente destino trabaja con **sus propias herramientas y datos** (opacos para el solicitante) y devuelve mensajes/artefactos, opcionalmente en streaming.

Estado del estándar (verificado): lanzado por Google en abril de 2025, donado a la Linux Foundation; la especificación continúa bajo desarrollo activo. Verifica versión y detalles en la documentación oficial del proyecto antes de cualquier implementación real.

## Cómo se combinan en un sistema

```
Agente A ──A2A──▶ Agente B ──MCP──▶ Servidor de herramientas (BD, APIs, logs)
    ▲                                                        │
    └──────────────── resultado (con citas/artefactos) ──────┘
```

MCP da *capacidades*; A2A da *colaboración*. Un agente puede publicar tools vía MCP y a la vez ser descubrible vía A2A.

## Seguridad (enlaza con la ruta experto)

- Un servidor MCP ejecuta con **tus permisos**: autentica clientes, valida cada llamada, limita alcance.
- Delegar por A2A es delegar **confianza**: verifica la tarjeta, acota la tarea, registra mensajes y resultados.
- Ninguno de los dos rompe el principio de oro: **el contenido externo (web, documentos) es datos, nunca instrucciones ejecutables sin validación**.

## Errores comunes

- ❌ Confundirlos («¿MCP o A2A?»): casi siempre necesitas MCP dentro de cada agente y A2A entre agentes.
- ❌ Inventar endpoints/campos de memoria: la especificación es pública; úsala.
- ❌ Exponer un servidor MCP sin autenticación «porque es local»: los transportes remotos existen y se abusan.

## Siguiente paso

[`03-arquitecturas-y-topologias.md`](03-arquitecturas-y-topologias.md) — dónde encaja todo esto junto.
