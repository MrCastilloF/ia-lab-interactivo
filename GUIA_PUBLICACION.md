# Guía de publicación en GitHub + activación de la demo (Pages)

> Tiempo estimado: ~5 minutos si el repositorio ya existe; ~10 si se crea desde cero.
> La demo es 100 % estática (HTML/CSS/JS en la raíz): **no hay build que configurar**.

## Opción A — Ya tienes el repo creado y esta carpeta clonada/subida

1. Fusiona estos archivos en la rama `main` (incluye `.github/workflows/pages.yml`).
2. Entra en el repo → **Settings → Pages**.
3. En **Build and deployment → Source**, elige **«GitHub Actions»**.
4. Espera a que el workflow **Deploy GitHub Pages** termine (pestaña *Actions*).
5. Tu demo quedará en: `https://<tu-usuario>.github.io/<nombre-del-repo>/`

> Si Pages ya estaba en modo «Deploy from a branch», cámbialo a Actions para usar el workflow incluido (publica la raíz completa, incluidos `docs/` y `ejemplos/` como archivos descargables).

## Opción B — Crear el repo nuevo desde esta carpeta (PowerShell)

```powershell
cd ruta\a\ia-lab-interactivo

# 1) Repositorio local
git init
git branch -M main
git add .
git commit -m "IA Lab Interactivo: demo visual + docs + ejemplos TS (sin backend)"

# 2) Crea el repo en tu cuenta y enlaza el remoto (elige visibilidad)
gh repo create ia-lab-interactivo --public --source=. --remote=origin --push
#    …o, sin gh:
#    1. Crea el repo vacío en github.com (nombre sugerido: ia-lab-interactivo)
#    2. git remote add origin https://github.com/<tu-usuario>/ia-lab-interactivo.git
#    3. git push -u origin main

# 3) (Opcional) Descripción y temas del repo
gh repo edit --description "Laboratorio visual de IA: LLM, tokens, embeddings, RAG, agentes, MCP y A2A. Sin backend, listo para Pages." `
  --add-topic artificial-intelligence,llm,rag,typescript,github-pages
```

## Verificación tras publicar

- [ ] `https://<usuario>.github.io/ia-lab-interactivo/` carga el hero con el mapa.
- [ ] Los 3 laboratorios responden sin consola abierta (F12): mapa, tokens, prompts, búsqueda.
- [ ] Los enlaces a `docs/*.md` y `ejemplos/*.ts` descargan/muestran el archivo (en Pages son estáticos; su render formato es en la vista del repo de GitHub).
- [ ] En la *About* del repo, enlaza la URL pública de la demo.

## Si algo falla

| Síntoma | Causa probable | Solución |
|---|---|---|
| 404 en la raíz | Pages no activado o Source ≠ GitHub Actions | Settings → Pages según Opción A, paso 3 |
| Workflow en rojo en *Actions* | Permisos/versiones del workflow | Revisa el log; el workflow incluido usa versiones estables v4/v5/v3 |
| La web carga pero sin estilos/datos | Rutas relativas rotas por subcarpeta | El repo raíz debe ser el sitio (no metas `index.html` en subcarpeta sin ajustar rutas) |
| Quiero repo privado con Pages | Pages público requiere repo público en planes gratuitos | Publica el repo o usa la cuenta/plan que lo permita; **nunca publiques claves en la demo** |

## Seguridad

- Este proyecto **no contiene claves** (los laboratorios son locales; el ejemplo de API va en modo simulado sin `OPENAI_API_KEY`).
- Si añades llamadas reales a un LLM desde la demo publicada, la clave quedaría visible en el navegador: usa un proxy propio con autenticación o deja el modo simulado.
- Añade siempre `.env` a `.gitignore` (ya incluido) y rota cualquier clave que haya tocado código público.
