# 01 · LLMs y tokens

> **Ruta de aprendizaje:** Tokens → Transformers → Prompt Engineering → RAG
> **Ejemplo ejecutable:** [`ejemplos/basico/01-tokens.ts`](../../ejemplos/basico/01-tokens.ts)
> **Laboratorio web:** pestaña *Laboratorios → Laboratorio de tokens*

## Definición concisa

Un **LLM** (Large Language Model) es un modelo de lenguaje entrenado a gran escala para predecir el siguiente **token** dado el contexto anterior. Repitiendo esa predicción token a token produce texto: respuestas, código, resúmenes, traducciones…

Un **token** es la unidad mínima que el modelo procesa. No es una palabra ni un carácter: es un fragmento de texto frecuente (subpalabra, palabra completa, signo de puntuación, trozo de código) decidido por un **tokenizador** entrenado para ello.

## Cómo funciona (en 4 pasos)

```
texto ──▶ tokenizador ──▶ [tokens] ──▶ modelo (Transformer) ──▶ siguiente token
                                                              ▲            │
                                                              └────────────┘ (bucle)
```

1. El texto se trocea en tokens (p. ej. varios algoritmos populares tipo BPE).
2. Cada token se convierte en un vector numérico (*embedding* de entrada).
3. El modelo procesa la secuencia y calcula la probabilidad del siguiente token.
4. Se muestrea uno (según temperatura/top-p) y se repite hasta terminar.

## Por qué importa en la práctica

- **Contexto:** la «ventana de contexto» se mide en tokens. Si tu prompt + respuesta superan el límite, se trunca o falla.
- **Coste:** las APIs cobran por token de entrada y de salida (consulta el precio vigente del proveedor; no uses cifras memorizadas).
- **Idioma y código:** el español y el código suelen gastar más tokens por idea que el inglés; el código muy denso, incluso más.
- **Prompt engineering:** diseñar prompts cortos y densos ahorra tokens sin perder calidad.

## Regla práctica (aproximada, no universal)

En español, ~1 token ≈ 3–4 caracteres es solo una estimación gruesa para dimensionar. **El conteo exacto depende del tokenizador del modelo.** Para presupuestos reales usa el tokenizador oficial del proveedor o su endpoint de conteo.

## Errores comunes

- ❌ Medir el prompt en palabras y sorprenderse con el coste en tokens.
- ❌ Asumir que «8K de contexto» son 8000 palabras.
- ❌ Pegar documentos enormes en el prompt en vez de usar RAG.

## Siguiente paso

[`02-transformers-y-atencion.md`](02-transformers-y-atencion.md) — qué ocurre dentro del modelo.
