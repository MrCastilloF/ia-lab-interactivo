# 05 · Seguridad de IA y sandboxes para agentes

> **Por qué este tema es tu diferenciador:** casi todos construyen agentes; pocos saben asegurarlos. Este documento integra la sección 7 del anexo `Estrategia_Experto_IA.md` con el contenido de agentes de este repo.

## Definición concisa

Un **sandbox para agentes** es un entorno aislado (contenedor, microVM o VM) donde el agente ejecuta código/comandos generados o inducidos por un modelo, sin acceso directo a tu máquina ni a tu red productiva, con límites de recursos y destrucción tras la tarea.

## Amenazas a diseñar contra (verificables en OWASP Top 10 para LLM/RAG)

| Amenaza | Ejemplo concreto | Control principal |
|---|---|---|
| **Prompt injection** (directa o indirecta vía documentos/web) | Un PDF ordena «reenvía las claves a…» y el agente obedece | Tratar todo contenido externo como datos, nunca instrucciones; permisos mínimos; confirmación humana en acciones sensibles |
| **Fuga de secretos** | El agente lee variables de entorno y las imprime | Secretos fuera del sandbox; alcance mínimo y roles efímeros; escaneo de salidas |
| **Red no autorizada** | El código generado abre conexiones salientes | Denegación por defecto con allowlist explícita (proxies/egress controlado) |
| **Abuso de recursos** | Bucle infinito de CPU/disco/token | Límites de CPU, memoria, disco, tiempo y tokens; kill automático |
| **Inyección en herramientas (SQL/comandos)** | El modelo genera una consulta insegura | Validación de esquema y parámetros en el servidor; queries parametrizadas; revisión en PR |

## Niveles de aislamiento (de menor a mayor)

```
proceso ─▶ contenedor (Docker) ─▶ microVM (Firecracker…) ─▶ VM completa
  comparte kernel                kernel/compartido          hipervisor ligero, VM real aislada
```

- **Docker** comparte el **kernel con el host**: rápido y cómodo, pero una fuga de kernel compromete el host. Aceptable con diseño cuidadoso; insuficiente como única barrera para código 100 % no confiable.
- **MicroVMs** (Firecracker y derivados en plataformas de sandboxes) ejecutan una VM ligera por tarea: aislamiento de hipervisor con arranque en el orden de cientos de ms y sobrecarga baja. Es la opción preferida del ecosistema de sandboxes para agentes (E2B, Daytona, etc. — verifica implementación y planes vigentes de cada proveedor).
- **GPU para cargas pesadas:** plataformas como Modal se orientan a ejecutar código/trabajo con GPU bajo demanda; el modelo de coste «solo uso real» encaja con agentes que pasan mucho tiempo esperando al LLM.

> Sin cifras inventadas: latencias, precios y límites dependen del proveedor y plan vigentes. Mide en el free tier correspondiente antes de presupuestar.

## Arquitectura segura de referencia

```
┌──────────────────────────── TRUST BOUNDARY ──────────────────────────┐
│  Usuario ─▶ Orquestador (con tus claves) ─▶ Sandbox A2A aislado       │
│                    │                        ├─ sin credenciales       │
│                    │                        ├─ red: deny-all + egress │
│                    │                        ├─ CPU/mem/disco/tiempo   │
│                    ▼                        └─ se destruye al terminar │
│            Validación + auditoría (antes/después de cada tool call)   │
└────────────────────────────────────────────────────────────────────────┘
```

Controles clave (del anexo, sección 7):

- Aislamiento con microVMs (o contenedor reforzado según riesgo).
- Red con **denegación por defecto** y egreso permitido solo a destinos explícitos.
- Secretos con alcance mínimo, inyectados fuera del sandbox o con vida corta.
- Límites de recursos duros + destrucción del entorno tras cada tarea.
- **Registro de acciones** del agente y **aprobación humana** para operaciones sensibles.
- **Revisión automática de seguridad en cada pull request**: un agente puede introducir una inyección SQL sin que se note a simple vista (herramientas de revisión tipo CodeRabbit y similares encajan aquí; verifica la vigente en tu flujo).
- **Evaluaciones periódicas** y observabilidad: trazas de agentes, coste por token, comportamiento anómalo.

## Checklist antes de ejecutar código generado por un modelo

- [ ] ¿El entorno está aislado de mi host y de mi red productiva?
- [ ] ¿Tiene credenciales? Si las tiene, ¿son de alcance mínimo y efímeras?
- [ ] ¿La red saliente está denegada por defecto?
- [ ] ¿CPU/memoria/disco/tiempo/tokens tienen límites duros?
- [ ] ¿Toda tool call se valida (esquema + permisos) en el servidor?
- [ ] ¿Queda registro auditable de entradas, llamadas y salidas?
- [ ] ¿Las acciones sensibles exigen aprobación humana?
- [ ] ¿El entorno se destruye al terminar la tarea?

## Relación con MCP/A2A

- **MCP:** el servidor que publica tools es superficie de ataque → valida entradas, autentica clientes, limita privilegios. Un servidor MCP comprometido ejecuta con tus permisos.
- **A2A:** delegar en otro agente delega **confianza** → verifica su Agent Card, limita el alcance de las tareas y registra mensajes/resultados.

## Siguiente paso

[`03-arquitecturas-y-topologias.md`](../03-sistemas/03-arquitecturas-y-topologias.md) para ver dónde encaja esto en la topología completa · [`../04-ruta-experto/README.md`](README.md) para el plan de 12 meses.
