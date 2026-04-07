# Instructions — UI Prototype Layout

Quick onboarding guide. Read this first before touching any code.

---

## §1 Setup inicial

### 1.1 Instalar dependencias

```bash
npm install   # Instala deps + lefthook git hooks automáticamente
```

### 1.2 Configurar el sistema de diseño (obligatorio, una sola vez)

```bash
npm run setup:design
```

El script te pregunta dos cosas:

1. **Token prefix** — el prefijo para todos tus CSS custom properties
   (ej. `--myapp-`, `--ds-`, `--ui-`). Se usará en `tokens.css` y `DESIGN.md`.

2. **Design system** — elige uno de los 58 sistemas disponibles en
   [awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
   (Apple, Linear, Vercel, Raycast, Cursor, Warp, y más),
   o selecciona `0` para llenar `DESIGN.md` manualmente.

El script descarga `DESIGN.md`, `design-preview.html` y `design-preview-dark.html`
e inyecta el scaffold de tokens en `app/styles/tokens.css` con tu prefijo elegido.
Después solo necesitas completar los valores OKLCH en `tokens.css` siguiendo `DESIGN.md §2/§3/§6`.

### 1.3 Iniciar el dev server

```bash
npm run dev   # Dev server en http://localhost:6173
```

### Plugins requeridos (una vez por equipo)

```bash
# Core (requeridos)
/install figma@claude-plugins-official
/install playwright@claude-plugins-official
/install context7@claude-plugins-official

# Recomendados
/install superpowers@claude-plugins-official
/install code-review@claude-plugins-official
/install everything-claude-code@everything-claude-code
```

### Fix NVM + zsh (si `node: command not found`)

Claude Code ejecuta comandos en un shell no-interactivo que solo sourcea `~/.zshenv`, no `~/.zshrc`.
Si NVM está inicializado solo en `.zshrc`, `node` y `npm` no estarán disponibles.

Solución completa: [docs/troubleshooting-node-nvm-zsh.md](docs/troubleshooting-node-nvm-zsh.md)

### Ver el sistema de diseño

Después de correr `setup:design`, abre en el browser:

```bash
open design-preview.html        # referencia visual (light) — generado por setup:design
open design-preview-dark.html   # referencia visual (dark)  — generado por setup:design
```

---

## §2 Sistema de diseño

### Fuente de verdad

**[`DESIGN.md`](DESIGN.md)** es la fuente de verdad para todas las decisiones visuales del proyecto.
Es un archivo en formato [Stitch](https://stitch.withgoogle.com/docs/design-md/overview) con 9 secciones
que describe colores, tipografía, componentes, elevación y más.

Antes de construir cualquier componente, lee la sección relevante de `DESIGN.md`.

### Prefijo de tokens

El prefijo se eligió durante `npm run setup:design`. Todos los CSS custom properties del proyecto
usan ese prefijo (ej. si elegiste `--myapp-`):

```css
/* Patrón general */
--[prefix]-color-bg         /* Fondo principal */
--[prefix]-color-text       /* Texto primario */
--[prefix]-accent           /* Color interactivo */
--[prefix]-surface-1        /* Superficie elevada (cards) */
--[prefix]-text-base        /* Tamaño de fuente base */
--[prefix]-shadow-md        /* Sombra para cards */
--[prefix]-radius-lg        /* Border radius para cards */
```

El prefix elegido está documentado en `DESIGN.md §9`. Todos los tokens están en
`app/styles/tokens.css` — **nunca hardcodear valores**.

### Las 9 secciones de DESIGN.md

| § | Contenido |
|---|-----------|
| §1 Visual Theme | Atmosfera general, dark-first, vibrancy |
| §2 Color Palette | Tabla completa de tokens con OKLCH y hex |
| §3 Typography | Font stack, jerarquía de tamaños, letter-spacing |
| §4 Component Stylings | Botones, cards, inputs, nav, badges, keys |
| §5 Layout Principles | Spacing system, grid, whitespace philosophy, radius scale |
| §6 Depth & Elevation | 5 niveles de sombra, shadow philosophy, CSS definitions |
| §7 Do's & Don'ts | Reglas explícitas de lo que se puede y no se puede hacer |
| §8 Responsive | Breakpoints, touch targets, estrategia de colapsado |
| §9 Agent Prompt Guide | Quick color reference + ejemplos de prompts para React + SCSS |

### Cómo agregar un nuevo token

1. Abre `app/styles/tokens.css`
2. Agrega la variable en el bloque `--proto-*` correspondiente (colores, tipografía, sombras, etc.)
3. Documenta el nuevo token en `DESIGN.md` §2 (o la sección correcta)
4. Referencia el token desde SCSS con `var(--proto-token-name)`

---

## §3 Convenciones de layout (OBLIGATORIO)

### Regla de oro

**SIEMPRE usar el desktop layout `_desktop`.**

```
✅ CORRECTO:   app/routes/_desktop.mi-feature.tsx   → renderiza DENTRO de MacWindow
❌ INCORRECTO: app/routes/mi-feature.tsx             → ruta fullscreen sin layout
```

**NUNCA crear rutas fullscreen** salvo que el task lo pida explícitamente.

### ¿Qué provee el layout `_desktop`?

El layout `_desktop/route.tsx` ya incluye:
- `MacMenuBar` — barra de menú superior (Apple icon → `/ui-ux`)
- `MacWindow` — ventana redimensionable con traffic lights
- `SwatchBar` — barra de paletas de colores en el bottom
- `<Outlet/>` — donde renderiza tu componente/prototipo

Tu componente solo necesita renderizar el contenido del `<Outlet/>` — no el chrome.

### Rutas en Layout A (macOS Desktop)

```
app/routes/
├── _desktop/              ← Layout envolvente (no tiene segmento de URL)
│   └── route.tsx          ← MacMenuBar + MacWindow + SwatchBar
├── _desktop._index.tsx    ← Ruta /  (home)
└── _desktop.mi-feature.tsx ← Ruta /mi-feature  ← ASÍ SE HACE
```

### Rutas en Layout B (Control Panel `/ui-ux`)

```
app/routes/
├── ui-ux/                 ← Layout del Control Panel
├── ui-ux._index.tsx       ← Ruta /ui-ux (index)
└── ui-ux.components.mi-componente/route.tsx  ← Ruta /ui-ux/components/mi-componente
```

---

## §4 Convenciones de componentes

### Reusar antes de crear

Antes de crear un componente nuevo, revisa `app/components/` — probablemente ya existe.

| Componente | Ubicación | Cuándo usarlo |
|------------|-----------|---------------|
| `MacMenuBar` | `app/components/mac-menu-bar/` | Siempre (lo incluye `_desktop`) |
| `MacWindow` | `app/components/mac-window/` | Siempre (lo incluye `_desktop`) |
| `SwatchBar` | `app/components/swatch-bar/` | Siempre (lo incluye `_desktop`) |
| `Sidebar` | `app/components/sidebar/` | Siempre (lo incluye `ui-ux`) |

### Proceso de 4 pasos para un componente nuevo

```
1. Crear en app/components/<nombre>/
   - <Nombre>.tsx
   - <nombre>.module.scss
   (co-locate siempre el SCSS con el componente)

2. Registrar en el sidebar:
   app/components/sidebar/Sidebar.tsx
   → agregar: { name: "Mi Componente", icon: <LuBox />, path: "/ui-ux/components/mi-componente" }

3. Crear preview route en Control Panel:
   app/routes/ui-ux.components.mi-componente/
   ├── route.tsx
   └── mi-componente.module.scss
   (ver ui-ux.components.task-card/ como ejemplo canónico)

4. Si tiene interacción en desktop:
   app/routes/_desktop.mi-componente.tsx
   (renderiza dentro de MacWindow)
```

### El Control Panel debe listar TODOS los componentes

`/ui-ux` es el catálogo vivo. Cada componente nuevo **debe aparecer en el sidebar**.
Si no está en el sidebar, no existe para el equipo.

### Estructura de un SCSS Module

```scss
// app/components/mi-componente/mi-componente.module.scss

@use "../../styles/tokens.css";  // No necesario — tokens se inyectan globalmente

.container {
  background: var(--proto-surface-1);
  border: 1px solid var(--proto-border-subtle);
  border-radius: var(--proto-radius-lg);
  box-shadow: var(--proto-shadow-ring);
  padding: var(--proto-space-6);
  font-family: var(--proto-font-sans);
  color: var(--proto-color-text);
}
```

**Nunca hardcodear colores, tamaños, o sombras.** Solo tokens.

---

## §5 Flujo de desarrollo

### Proceso completo para cada componente

```
@design-advisor     Pre-build: brief de diseño (dirección, tokens, estados)
       ↓
/tdd                RED → GREEN → IMPROVE (escribir el test primero)
       ↓
Build               SCSS Modules + tokens + HTML semántico
       ↓
@design-reviewer    Score post-build (Nielsen + Laws of UX + WCAG) — solo lectura
       ↓
@design-polisher    Refina spacing, tipografía, motion — escribe código
       ↓
@accessibility-hardener   WCAG 2.2 AA + edge cases — escribe código
       ↓
npm run validate    Debe pasar sin errores
```

### Agentes disponibles

| Agente | Fase | Qué hace |
|--------|------|----------|
| `@design-advisor` | Pre-build | Brief de diseño: dirección visual, paleta, tipografía, estados |
| `@design-reviewer` | Post-build | Score contra Nielsen, Laws of UX, WCAG — solo lectura |
| `@design-polisher` | Polish | Corrige spacing, alineación, tipografía, motion — escribe código |
| `@accessibility-hardener` | Harden | Audit WCAG 2.2 AA + edge cases — escribe código |

### Scripts de validación

```bash
npm run validate    # typecheck + lint (DEBE PASAR antes de cualquier commit)
npm run build       # build de producción
npm run typecheck   # solo TypeScript
npm run lint        # solo oxlint + stylelint
npm run lint:fix    # auto-fix de lint issues
```

### Git workflow

Usar **gitflow branches** — ver [CONTRIBUTING.md](CONTRIBUTING.md):

```
feature/nombre-del-feature
fix/descripcion-del-bug
enhancement/mejora
```

Lefthook corre automáticamente en pre-commit: typecheck + oxlint + stylelint.
**Nunca usar `--no-verify`** — está bloqueado por hooks de Claude Code.
