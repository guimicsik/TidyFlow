# TidyFlow — Design Tokens (Cores, Fontes e Física)

Guia portátil de cores, tipografia e tokens visuais do Design System Neo-Brutalista do TidyFlow (**Editorial Monochrome + Electric Blue**), extraído de `client/theme/tokens.css` e `client/theme.css`.

---

## 1. Tipografia

- **Fonte principal:** Archivo (Google Fonts)
- **CSS `@import`:**
  ```css
  @import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100..900;1,100..900&display=swap');
  ```
- **HTML `<link>`:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
  ```
- **Font Family:**
  ```css
  "Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif
  ```

### Pesos
| Uso | Peso | Token |
| :--- | :--- | :--- |
| Medium / Toggle | `600` | `--tf-font-weight-medium`, `--tf-font-weight-toggle` |
| Bold / Tile / Rollback | `800` | `--tf-font-weight-bold`, `--tf-font-weight-tile`, `--tf-font-weight-rollback` |
| Hero | `900` | `--tf-font-weight-hero` |

### Tamanhos e Ajustes
| Uso | Valor | Token |
| :--- | :--- | :--- |
| Hero | `32px` (letter-spacing `-0.5px`) | `--tf-font-size-hero` |
| Tile | `14px` (line-height `1.25`) | `--tf-font-size-tile` |
| Preset Select | `13px` | `--tf-font-size-preset-select` |
| Botão de Modal | `12px` | `--tf-font-size-modal-btn` |
| Rollback | `11.5px` | `--tf-font-size-rollback` |
| Toggle | `11px` | `--tf-font-size-toggle` |
| Label de Preset | `10px` | `--tf-font-size-preset-label` |

---

## 2. Paleta de Cores

### Base & Superfícies (Dark Monochrome)
| Papel | Hex | Token |
| :--- | :--- | :--- |
| Fundo do App | `#171717` | `--tf-bg-app` |
| Superfície Profunda / Header Modal / Árvore | `#181818` | `--tf-modal-header-bg`, `--tf-editor-tree-bg` |
| Fundo do Editor | `#1e1e1e` | `--tf-editor-bg` |
| Fundo Collect | `#202020` | `--tf-collect-bg` |
| Superfície Card / Modal / Barra | `#212121` | `--tf-modal-bg`, `--tf-preset-bar-bg` |
| Linha / Box Secundário | `#232323` / `#242424` / `#252525` | `--tf-editor-row-bg`, `--tf-collect-box-bg`, `--tf-editor-topbar-bg` |
| Ghost / Toggle OFF / Switch OFF | `#262626` | `--tf-neo-ghost-bg`, `--tf-neo-toggle-off-bg` |
| Ghost / Toggle OFF Hover | `#323238` | `--tf-neo-toggle-off-hover` |
| Bordas Sutis (Editor / Collect) | `#303030` / `#363636` / `#555555` | `--tf-editor-row-border`, `--tf-collect-box-border`, `--tf-collect-btn-cancel-border` |
| Borda Neo-Brutalista Padrão | `#000000` | `--tf-neo-border-color` |
| Texto Principal (App) | `#d4d4d4` | `--tf-text-app` |
| Texto Secundário / Aviso | `#9a9a9a` | `--tf-notice-color` |

### Ação Primária (Electric Blue)
| Estado | Hex | Token |
| :--- | :--- | :--- |
| Base (Hero / Primário / Toggle ON) | `#3B82F6` | `--tf-neo-hero-bg`, `--tf-neo-primary-bg`, `--tf-accent` |
| Hover | `#60A5FA` | `--tf-neo-hero-hover`, `--tf-neo-primary-hover`, `--tf-accent-hover` |
| Active / Selecionado | `#2563EB` | `--tf-neo-hero-active`, `--tf-preset-menu-selected-bg` |
| Texto sobre Primário | `#FFFFFF` | `--tf-neo-hero-text`, `--tf-neo-primary-text` |
| Parcial (Ciano) | `#0EA5E9` | `--tf-neo-toggle-partial-bg` |
| Dropdown Menu (Pastel) | `#DBEAFE` | `--tf-preset-menu-bg` |

### Tiles Claros (Neutro Alto Contraste)
| Estado | Hex | Token |
| :--- | :--- | :--- |
| Base | `#E4E4E7` | `--tf-neo-tile-bg` |
| Hover | `#F4F4F5` | `--tf-neo-tile-hover` |
| Active | `#D4D4D8` | `--tf-neo-tile-active` |
| Texto | `#000000` | `--tf-neo-tile-text` |

### Estados Semânticos (Sucesso e Perigo)
| Papel | Base | Hover | Active | Texto |
| :--- | :--- | :--- | :--- | :--- |
| Sucesso | `#10B981` | `#26EBAB` | — | `#000000` |
| Perigo / Alerta / Rollback | `#EF4444` | `#F87171` | `#DC2626` | `#000000` |
| Botão Fechar | `#EF4444` | `#DC2626` | `#B91C1C` | `#FFFFFF` |

---

## 3. Geometria, Bordas e Física Neo-Brutalista

- **Borda padrão:** `2px solid #000000`
- **Border radius:** `6px` padrão (`--tf-neo-radius`), `4px` compacto (`--tf-neo-radius-sm`)
- **Animação:** `0.12s cubic-bezier(0.2, 0, 0, 1)`
- **Repouso (Rest):** `transform: translate(0, 0); box-shadow: 0px 0px 0px #000000;`
- **Hover (Elevação + Sombra Rígida):**
  - Hero: `translate(-4px, -4px)` + `box-shadow: 4px 4px 0px #000000`
  - Tile: `translate(-3px, -3px)` + `box-shadow: 3px 3px 0px #000000`
  - Mini / Botões menores: `translate(-2px, -2px)` + `box-shadow: 2px 2px 0px #000000`
  - Modal: `box-shadow: 6px 6px 0px 0px #000000`
- **Click (Active):** retorna para `translate(0, 0)` com sombra `0px 0px 0px #000000`.

---

## 4. Snippet CSS Pronto para Migração

```css
@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100..900;1,100..900&display=swap');

:root {
  /* Tipografia */
  --font-family: "Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-weight-medium: 600;
  --font-weight-bold: 800;
  --font-weight-hero: 900;

  /* Superfícies e Texto */
  --bg-app: #171717;
  --bg-surface: #212121;
  --bg-elevated: #262626;
  --text-primary: #d4d4d4;
  --text-muted: #9a9a9a;
  --border-color: #000000;

  /* Primário (Electric Blue) */
  --primary-bg: #3B82F6;
  --primary-hover: #60A5FA;
  --primary-active: #2563EB;
  --primary-text: #FFFFFF;

  /* Neutro Claro */
  --tile-bg: #E4E4E7;
  --tile-hover: #F4F4F5;
  --tile-active: #D4D4D8;
  --tile-text: #000000;

  /* Semânticas */
  --success-bg: #10B981;
  --success-hover: #26EBAB;
  --danger-bg: #EF4444;
  --danger-hover: #F87171;
  --danger-active: #DC2626;
  --info-bg: #0EA5E9;

  /* Geometria e Física */
  --border-w: 2px;
  --radius: 6px;
  --radius-sm: 4px;
  --shadow-hero: 4px 4px 0px #000000;
  --shadow-tile: 3px 3px 0px #000000;
  --shadow-mini: 2px 2px 0px #000000;
  --shadow-modal: 6px 6px 0px #000000;
  --anim-duration: 0.12s;
  --anim-easing: cubic-bezier(0.2, 0, 0, 1);
}
```
