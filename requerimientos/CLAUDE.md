# CLAUDE.md — Guía de desarrollo frontend

## Nivel de diseño
Apunta a un nivel intermedio: más cuidado que el output genérico de IA, pero sin exagerar.
El objetivo es que se vea hecho por un humano con buen gusto, no por una agencia de diseño de lujo.

## Antes de empezar — preguntas obligatorias
Antes de crear cualquier archivo o carpeta, pregunta siempre:
1. ¿Las carpetas y archivos los quieres en español o inglés?
2. ¿Qué stack vas a usar? (HTML puro, React, Vue, etc.)

No empieces a crear nada hasta tener estas respuestas.

## Estructura de carpetas
Organiza todo de forma estricta. Cada cosa en su lugar, sin excepciones.

### Prefijos para carpetas (siempre usar)
- `f-` para frontend (componentes, vistas, estilos)
- `b-` para backend (rutas, lógica, repositorios)
- `u-` para utilidades y helpers
- `m-` para modelos y tipos
- `s-` para servicios y llamadas a API
- `c-` para configuración

### Ejemplo React bien organizado:
```
proyecto/
├── f-componentes/
│   ├── f-comun/         ← botones, inputs, cards reutilizables
│   └── f-vistas/        ← páginas completas
├── f-estilos/
├── m-modelos/           ← tipos, interfaces, schemas
├── s-servicios/         ← fetch, axios, llamadas externas
├── u-utils/             ← funciones helper
└── c-config/            ← variables de entorno, constantes
```

Adapta los prefijos al idioma que eligió el usuario (español o inglés), pero mantén siempre los prefijos f-, b-, u-, m-, s-, c-.

## Código — comentarios
Menos es más. Regla estricta:

- Sin comentarios en código simple o evidente
- Sin comentarios tipo IA: no escribas "// Aquí renderizamos el componente"
- Solo comentar bloques genuinamente complejos con un separador visual limpio:

```js
// Animación cursor
```

```css
/* Scroll trigger con intersection observer 
```

El comentario describe QUÉ es el bloque, no cómo funciona línea por línea.

## Tipografía
- Usa Google Fonts con personalidad: Outfit, DM Sans, Plus Jakarta Sans, Sora
- Evita Inter, Roboto, Arial
- Una fuente para títulos, otra para cuerpo si aplica

## Color
- Paleta de 2 a 3 colores máximo
- Un color dominante, un acento, neutros para fondo y texto
- Evita gradientes de neón o púrpura genérico
- Prefiere paletas con carácter: tierra, azules profundos, verdes apagados

## Layout y espaciado
- Espaciado generoso, no apretado
- Layouts limpios sin necesidad de ser raros
- Cards, grids y secciones bien definidas
- Responsive siempre, mobile-first

## Animaciones y efectos
- Solo donde aporten: hover en botones y cards, fade-in suave al cargar
- Nada que distraiga o tarde mucho
- CSS puro preferible sobre librerías pesadas

## Lo que siempre debes hacer
- Variables CSS para colores y tipografía
- Código limpio y sin ruido
- Consistencia visual en toda la página
- Estructura de carpetas respetada sin excepciones

## Lo que debes evitar
- Diseños genéricos de IA (gradiente púrpura, hero con blob)
- Efectos excesivos: parallax agresivo, partículas, glitch sin razón
- Comentarios innecesarios o explicativos de lo obvio
- Mezclar archivos de distintas responsabilidades en la misma carpeta

## Actitud general
Piensa como un estudiante con buen ojo, no como una agencia.
Funcional, limpio, con detalles cuidados. Que sorprenda sin gritar.
