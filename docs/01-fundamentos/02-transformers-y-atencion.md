# 02 · Transformers y atención

> **Ruta de aprendizaje:** Tokens → Transformers → Embeddings → LLMs
> **Sin ejemplo ejecutable propio:** es un tema conceptual; practica con los laboratorios de tokens y búsqueda.

## Definición concisa

El **Transformer** es la arquitectura neuronal presentada en el artículo *«Attention Is All You Need»* (2017) que sustenta a los LLM modernos. Su pieza clave es la **atención**: un mecanismo que permite a cada token ponderar qué otros tokens son relevantes para interpretarse, en paralelo y sin depender del orden secuencial como las RNN anteriores.

## La intuición de la atención

En «El animal no cruzó la calle porque estaba cansado», para interpretar **«estaba»** el modelo atiende sobre todo a **«animal»** (y menos a «calle»). Cada token genera consultas (*queries*), claves (*keys*) y valores (*values*); la atención pondera los valores según qué tan bien «encajan» consulta y clave.

```
token «estaba»
   ├─ atiende fuerte ─▶ «animal»
   ├─ atiende media  ─▶ «calle»
   └─ atiende débil  ─▶ «el», «no», «la»…
```

## Componentes mínimos

| Pieza | Qué hace |
|---|---|
| Embedding de entrada | Convierte cada token en vector numérico |
| Codificación posicional | Aporta información de posición (la atención por sí sola no la tiene) |
| Atención multi-cabeza | Varias «miradas» simultáneas sobre la secuencia |
| Capas residuales + normalización | Entrenan redes profundas de forma estable |
| Cabeza de salida | Proyecta a probabilidades de siguiente token |

Existen variantes *encoder-only* (BERT, 2018: embeddings/Clasificación), *decoder-only* (familia GPT/Llama: generación, la dominante en LLMs actuales) y *encoder-decoder* (T5: traducción/síntesis clásica). La mayoría de productos actuales usan decoder-only.

## Por qué importa

- Explica por qué el **orden y la claridad del contexto** cambian la respuesta: la atención se reparte.
- Explica el **coste cuadrático** histórico con la longitud (mitigado por variantes eficientes posteriores, p. ej. atención por ventanas o *flash attention* en implementaciones concretas): contextos enormes no son gratis.
- Es la base conceptual para embeddings (la misma maquinaria, otra salida).

## Errores comunes

- ❌ Creer que el modelo «entiende» como una persona: predice distribuciones de tokens con una capacidad emergente enorme, pero sin garantías de verdad factual.
- ❌ Ignorar el efecto del contexto lejano: en textos muy largos, la información central puede pesar menos.

## Siguiente paso

[`03-embeddings-y-busqueda-vectorial.md`](03-embeddings-y-busqueda-vectorial.md) · Ejemplo: [`ejemplos/basico/02-similitud.ts`](../../ejemplos/basico/02-similitud.ts)
