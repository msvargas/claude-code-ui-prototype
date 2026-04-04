# Troubleshooting: `node: command not found` en Claude Code con NVM + zsh

**Área:** Developer Tooling / Claude Code  
**Stack afectado:** macOS + zsh + NVM  
**Síntoma principal:** `/bin/sh: node: command not found` al ejecutar hooks o herramientas desde Claude Code

---

## Descripción del problema

Al usar Claude Code con NVM como gestor de versiones de Node.js, el agente no puede encontrar el binario `node` al ejecutar comandos o hooks.

El error típico es:

```
/bin/sh: node: command not found
```

o bien:

```
npm:2: command not found: npm
```

El problema **no** es una mala instalación. Node está correctamente instalado vía NVM y funciona en la terminal interactiva.

---

## Causa raíz

Claude Code ejecuta comandos en un **shell no-interactivo, no-login**. En zsh, este tipo de shell **solo sourcea `~/.zshenv`** y omite completamente `~/.zshrc` y `~/.zprofile`.

La inicialización de NVM (que expone `node`, `npm`, `npx` al PATH) casi siempre está en `~/.zshrc`, que nunca se carga en el contexto de Claude Code.

### Tabla de archivos de startup en zsh

| Archivo        | Login shell | Interactive shell | Non-interactive shell |
|----------------|:-----------:|:-----------------:|:---------------------:|
| `~/.zshenv`    | ✅           | ✅                 | ✅ ← único que carga Claude Code |
| `~/.zprofile`  | ✅           | ❌                 | ❌                     |
| `~/.zshrc`     | ❌           | ✅                 | ❌                     |
| `~/.zlogin`    | ✅           | ❌                 | ❌                     |

---

## Solución

Mover la inicialización de NVM a `~/.zshenv` para que esté disponible en **todos** los contextos de shell.

### Paso 1 — Editar (o crear) `~/.zshenv`

```zsh
# ~/.zshenv

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

> **Nota sobre `--no-use`:** Existe un flag `--no-use` que inicializa NVM sin activar la versión default. **No lo uses** — aunque ahorra ~50-100ms de startup, causa que `node` y `npm` no estén disponibles en shells no-interactivos (Claude Code, CI, Playwright, lefthook, etc.), lo cual obliga a workarounds con `source ~/.nvm/nvm.sh` en cada comando. El costo de startup sin `--no-use` es mínimo y elimina toda una clase de problemas.

### Paso 2 — Verificar sin reiniciar la terminal

```zsh
source ~/.zshenv

# Simular el comportamiento de Claude Code (shell no-interactivo)
zsh -c 'which node'
zsh -c 'node --version'
zsh -c 'which npm'
```

Los tres comandos deberían devolver paths válidos bajo `~/.nvm/versions/node/...`.

### Paso 3 — Configurar `env.PATH` en `~/.claude/settings.json`

El paso anterior (`.zshenv`) soluciona `zsh -c` y shells nuevos, pero **el Bash tool de Claude Code no lee `~/.zshenv`** — usa un entorno capturado del terminal que lo lanzó. La herramienta `defaultShell` solo acepta `bash` o `powershell` (no `zsh`).

La solución definitiva: agregar `PATH` explícitamente en la configuración global:

```json
// ~/.claude/settings.json
{
  "env": {
    "PATH": "/Users/TU_USUARIO/.nvm/versions/node/v24.13.1/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
  }
}
```

> **Nota:** Esto requiere reiniciar Claude Code para tomar efecto. Cuando cambies de versión de Node con `nvm alias default X`, actualizá este path también.

### Paso 4 — Reiniciar Claude Code

Cerrar y volver a abrir Claude Code para que tome el nuevo entorno.

### Paso 5 — Verificar que funciona

```bash
# Dentro de Claude Code (Bash tool):
which node && node --version && which npm
```

Si devuelve paths bajo `~/.nvm/versions/node/...`, está correcto.

---

## Herramientas externas: lefthook, Playwright, Claude Preview

El `env.PATH` solo afecta al Bash tool de Claude Code. Otras herramientas que spawnean procesos tienen su propio contexto:

| Herramienta | Spawner | Solución |
|-------------|---------|----------|
| **Claude Code Bash tool** | Entorno interno | `env.PATH` en `~/.claude/settings.json` |
| **Claude Preview** (`launch.json`) | Spawn directo | `/bin/zsh -c "npm run dev"` como `runtimeExecutable`+`runtimeArgs` |
| **Lefthook** (git hooks) | `/bin/sh` | `zsh -c 'npx ...'` wrapper por comando |
| **Playwright** (`webServer`) | `child_process` | `zsh -c 'npm run dev'` en `command` |

Ejemplo de `launch.json` para Claude Preview:
```json
{
  "runtimeExecutable": "/bin/zsh",
  "runtimeArgs": ["-c", "npm run dev"],
  "port": 6173
}
```

Ejemplo de `lefthook.yml`:
```yaml
stylelint:
  glob: "*.{scss,css}"
  run: zsh -c 'npx stylelint --fix {staged_files}'
```

En todos los casos, `zsh -c` fuerza la lectura de `~/.zshenv` → NVM se carga → `node`/`npm`/`npx` están en PATH.

---

## Caso especial: `zsh-nvm` con lazy load

Si usás el plugin `zsh-nvm` con `NVM_LAZY_LOAD=true` en tu `.zshrc`, el problema es el mismo y la solución también aplica: el lazy loader de NVM nunca se inicializa en shells no-interactivos.

En ese caso, la solución más limpia es tener la inicialización estándar de NVM en `~/.zshenv` (sin lazy load, ya que el overhead en non-interactive es mínimo con `--no-use`) y mantener `zsh-nvm` en `.zshrc` solo para la experiencia interactiva.

---

## Qué NO hacer

- **No mover todo `.zshrc` a `.zshenv`:** aliases, completions, configuración de prompt y otros setups interactivos no deberían correr en shells no-interactivos. Solo mover variables de entorno y PATH exports que necesiten estar universalmente disponibles.
- **No usar `sudo npm install -g`** como workaround: no resuelve el problema de PATH y genera conflictos de permisos.

---

## Contexto adicional

Este mismo problema afecta a otras herramientas que spawnean shells no-interactivos:

- CI/CD pipelines (GitHub Actions, scripts de Fury)
- Otros agentes de coding (Cursor, Copilot, Cline, Aider)
- Scripts ejecutados vía `zsh -c '...'`

La regla general: si un comando funciona en tu terminal pero falla en un script o agente, la primera pregunta es *¿qué archivos de startup lee este shell?*

---

## Referencias

- [Why Claude Code Can't Find Your Tools — layer5.io](https://layer5.io/blog/engineering/why-claude-code-cant-find-your-tools/)
- [Making nvm play nice with zsh and Claude Code — typevolant.com](https://typevolant.com/making-nvm-behave-nice-with-zsh-claude-code/)
- [Claude Code Troubleshooting Docs — Anthropic](https://code.claude.com/docs/en/troubleshooting)
- [zsh startup files — zsh.sourceforge.net](https://zsh.sourceforge.net/Doc/Release/Files.html)
