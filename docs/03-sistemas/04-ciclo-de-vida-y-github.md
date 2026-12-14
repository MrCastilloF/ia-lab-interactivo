# 04 · Ciclo de vida del desarrollo con IA + GitHub, Markdown y Node.js

> **Ruta de aprendizaje:** Prompt → RAG → Evaluación, y este tema atraviesa todo.
> **Este repo es el ejemplo:** demo en GitHub Pages + ejemplos TS sin dependencias + CI con Actions.

## El ciclo de vida (práctica establecida)

```
1 Definir      problema medible + qué NO hará el sistema
2 Datos        fuentes, permisos, calidad, chunking/índice si aplica
3 Prototipo    prompt/RAG/agente mínimo que funcione de punta a punta
4 Evaluación   set de casos reales + métricas (calidad, latencia, coste)
5 Despliegue   entorno real con claves seguras, límites y observabilidad
6 Mejora       iterar con datos de uso real; re-evaluar en cada cambio
   └────────────── volver a 4 ──────────────┘
```

La frase que ordena todo: **sin evaluación no hay mejora**; hay opiniones.

## GitHub como taller

| Pieza | Uso en proyectos de IA |
|---|---|
| **Repositorio** | Código + prompts versionados como código + datasets de evaluación (sin secretos) |
| **Ramas/PRs** | Cambios pequeños revisados; mensajes que expliquen el porqué y la métrica afectada |
| **Actions (CI)** | Tests de ejemplos, lint, revisión de seguridad automática en cada PR |
| **Pages** | Demos/docs estáticas sin backend (este proyecto) |
| **Secrets** | Claves API solo en CI/servidor; jamás en el repo ni en JS publicado |

## Markdown como documentación viva

- Un archivo por tema (como esta carpeta) enlazado desde el README: navegable en GitHub y versionable con diffs legibles.
- Diagramas versionados junto al texto (SVG en `docs/diagramas/`), no capturas opacas.
- Cada concepto con: definición, diagrama, ejemplo ejecutable y siguiente paso.

## Node.js + TypeScript como laboratorio

```powershell
# Requisitos: Node 22+ (ejecuta .ts directamente, sin tsc ni npm install)
node ejemplos/basico/01-tokens.ts
node ejemplos/medio/02-rag-en-memoria.ts
node ejemplos/avanzado/01-agente-herramientas.ts
```

Por qué este stack para aprender: tipado visible en los ejemplos (interfaces `ProveedorLLM`, `Herramienta`, `AgentCard`), ecosistema de SDKs oficiales de proveedores y MCP, y despliegue natural a servicios/contenedores cuando el proyecto crece. Python es la otra opción habitual para ML (ver ruta experto): elige uno base y profundiza; transfieren.

## Publicar la demo (Pages) — resumen

1. Sube el repo a GitHub (rama `main`).
2. *Settings → Pages → Build and deployment → Source: GitHub Actions*.
3. Este repo incluye [`.github/workflows/pages.yml`](../../.github/workflows/pages.yml): en cada push a `main` publica la raíz (estática, sin build) en `https://<usuario>.github.io/<repo>/`.
4. Verifica la URL y enlázala en la *About* del repo.

Guía completa paso a paso: [`GUIA_PUBLICACION.md`](../../GUIA_PUBLICACION.md).

## Checklist de «de demo a producto»

- [ ] Casos de evaluación reales y métrica anotada en el README/PR
- [ ] Claves fuera del código; límites de tokens/pasos/coste
- [ ] Registro de llamadas a herramientas (auditoría)
- [ ] Revisión de seguridad en CI
- [ ] Documentación: qué hace, qué no hace, cómo ejecutarlo, cómo medirlo

## Siguiente paso

Ruta experta completa (12 meses, portfolio, KPIs): [`../04-ruta-experto/README.md`](../04-ruta-experto/README.md)
