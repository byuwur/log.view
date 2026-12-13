# LOG.view

<!--
  File: README.md
  Desc: Introduces LOG.view and documents its usage and setup.
  Deps: None.
  Copyright (c) 2026 Andrés Trujillo [Mateus] byUwUr
-->

Append structured logs, search messages and filter by level.

[Live playground](https://log.byuwur.co/) · [HTML quick start](#quick-start) · [npm and frameworks](#npm-and-frameworks)

![LOG.view preview](prev.jpg)

## Index

1. [Quick start](#quick-start)
2. [Try it](#try-it)
3. [Downloads](#downloads)
4. [API and options](#api-and-options)
5. [Themes](#themes)
6. [Checks and releases](#checks-and-releases)
7. [Related projects](#related-projects)
8. [License](#license)

## Quick start

### <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg" width="18" alt="" /> HTML

```html
<link href="https://cdn.jsdelivr.net/gh/byuwur/log.view@latest/log.min.css" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/gh/byuwur/log.view@latest/log.min.js" defer></script>
<div id="viewer" data-theme="light"></div>
<script>
  document.addEventListener("DOMContentLoaded", () => {
    const logs = byLOGviewer(document.getElementById("viewer"), "INFO Server ready");
    logs.append({ level: "error", timestamp: "2026-10-30T09:00:00Z", message: "Request failed", status: 503 });
  });
</script>
```

Pin a published tag in place of `@latest` for a fixed version.

### Offline use and Content Security Policy

The renderer loads no remote scripts, fonts, or styles. Local library files work without a CDN, including in a `file://` host. Host optional `log.themes.css` locally for extra palettes. The online playground and exported CDN starter still require internet access; a local starter requires all referenced files beside it. Playground fetches and clipboard permissions remain subject to browser restrictions.

Allow the script and style origins in your CSP. Authorize inline initialization and custom theme CSS separately, or move them into local files. The controls use static HTML templates and do not support enforced Trusted Types.

### npm and frameworks

Use plain JavaScript, a web component or an adapter for React, Vue, Svelte, Angular or Solid.

```sh
npm install @byuwur/log.view
```

The examples import the base stylesheet. Add `@byuwur/log.view/themes.css` for optional palettes. The package uses modern ES modules with top-level await. Mount it on the client. The browser uses the first loaded copy of this library’s classic global.

| Entry                                 | Verified consumer versions                                               |
| ------------------------------------- | ------------------------------------------------------------------------ |
| Vanilla JS and native custom elements | Modern browsers with ES modules and top-level await. No framework peer.  |
| React                                 | 16.8.0 through 19.x (hooks)                                              |
| Vue                                   | 2.7.16, or 3.0.3 through 3.x (component instance exposure)               |
| Svelte                                | 5.59.0 through 5.x (component source and compiled client/server entries) |
| Solid                                 | 1.5.0 through 1.x (typed package exports)                                |
| Angular core                          | 21.2.26 through 22.x (partially compiled with Angular 21.2.26)           |

Optional peers use minimum versions only. Check the table for Vue 3 compatibility. Solid 2.0.5 lacks the required exports. TypeScript consumers need a resolver that understands package exports and `.d.mts`. The early React, Vue and Solid boundaries were checked with TypeScript 4.7.4 and NodeNext resolution. Preact/compat, Next.js, Nuxt, SvelteKit and Astro are application recipes.

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg" width="18" alt="" /> Vanilla JS</summary>

`src/main.js`

```javascript
import { createInstance } from "@byuwur/log.view";
import "@byuwur/log.view/style.css";

const host = document.createElement("div");
document.body.append(host);
const view = createInstance(host, "INFO Ready");
await view.ready;
// Call view.update(value, options) for changes and view.destroy() on unmount.
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg" width="18" alt="" /> React</summary>

`src/App.jsx`

```jsx
import React from "react";
import LOGview from "@byuwur/log.view/react";
import "@byuwur/log.view/style.css";

export default function App() {
  const value = "INFO Ready";
  return <LOGview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/angular/angular-original.svg" width="18" alt="" /> Angular</summary>

`src/main.ts`

```typescript
import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import LOGview from "@byuwur/log.view/angular";
import "@byuwur/log.view/style.css";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [LOGview],
  template: '<LOGview [value]="value" />'
})
class App {
  value = "INFO Ready";
}

bootstrapApplication(App).catch(console.error);
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/vuejs/vuejs-original.svg" width="18" alt="" /> Vue</summary>

`src/App.vue`

```vue
<script setup>
import LOGview from "@byuwur/log.view/vue";
import "@byuwur/log.view/style.css";

const value = "INFO Ready";
</script>

<template>
  <LOGview :value="value" />
</template>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/svelte/svelte-original.svg" width="18" alt="" /> Svelte</summary>

`src/App.svelte`

```svelte
<script>
  import LOGview from "@byuwur/log.view/svelte";
  import "@byuwur/log.view/style.css";

  const value = "INFO Ready";
</script>

<LOGview {value} />
```

</details>

<details>
<summary><img src="https://github.com/solidjs.png?size=48" width="18" alt="" /> Solid</summary>

`src/App.jsx`

```jsx
import LOGview from "@byuwur/log.view/solid";
import "@byuwur/log.view/style.css";

export default function App() {
  const value = "INFO Ready";
  return <LOGview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/preactjs/preact-www@f934b07c6929c03bc72701a9c141afdacfed481e/src/assets/app-icon.png" width="18" alt="" /> Preact</summary>

Use a Preact project with `@preact/preset-vite`, which aliases React to `preact/compat`.

`src/app.jsx`

```jsx
import React from "react";
import LOGview from "@byuwur/log.view/react";
import "@byuwur/log.view/style.css";

export function App() {
  const value = "INFO Ready";
  return <LOGview value={value} />;
}

export default App;
```

</details>

<details>
<summary><img src="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png" width="18" alt="" /> Next.js</summary>

`app/page.jsx`

```jsx
"use client";

import React from "react";
import LOGview from "@byuwur/log.view/react";
import "@byuwur/log.view/style.css";

export default function App() {
  const value = "INFO Ready";
  return <LOGview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/nuxt/nuxt.com@1f83e35d457732b156cc3be1a6f0c726c1496220/public/icon.png" width="18" alt="" /> Nuxt</summary>

`app/app.vue`

```vue
<script setup>
import LOGview from "@byuwur/log.view/vue";
import "@byuwur/log.view/style.css";

const value = "INFO Ready";
</script>

<template>
  <LOGview :value="value" />
</template>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/sveltejs/svelte.dev@7fb7bc77f670eab419ca992eccc2b8d7b01138f6/apps/svelte.dev/static/favicon.png" width="18" alt="" /> SvelteKit</summary>

`src/routes/+page.svelte`

```svelte
<script>
  import LOGview from "@byuwur/log.view/svelte";
  import "@byuwur/log.view/style.css";

  const value = "INFO Ready";
</script>

<LOGview {value} />
```

</details>

<details>
<summary><img src="https://github.com/withastro.png?size=48" width="18" alt="" /> Astro</summary>

`src/pages/index.astro`

```astro
---
import { LOGview } from "@byuwur/log.view/element";
import "@byuwur/log.view/style.css";
---

<LOGview value={"INFO Ready"} />
<script>
  import { defineElement } from "@byuwur/log.view/element";
  defineElement();
</script>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/webcomponents/webcomponents-icons@9e5e637a1951c1e27dd06ca7076fb28ced4e8f77/logo/logo_48x48.png" width="18" alt="" /> Web Components</summary>

The native HTML tag is `<by-log-view>`. `defineElement()` registers it and returns its constructor.

`src/main.js`

```javascript
import { defineElement } from "@byuwur/log.view/element";
import "@byuwur/log.view/style.css";

const LOGview = defineElement();
const element = new LOGview();
element.value = "INFO Ready";
document.body.append(element);
```

</details>

## Try it

[Playground](https://log.byuwur.co/)

The library contains no tracking. The [privacy policy](https://byuwur.co/privacy/dotview) and [cookie policy](https://byuwur.co/cookies/dotview) apply only to the hosted landing page and playground.

Open [index.html](index.html) locally. Its host assets use the network. Exported starters use the default settings. The playground accepts local files up to 30 MiB.

## Downloads

[ZIP](https://github.com/byuwur/log.view/releases/latest/download/log.view.zip) · [Minified ZIP](https://github.com/byuwur/log.view/releases/latest/download/log.view.minified.zip)

## API and options

1. [Input, parsing, and API](#input-parsing-and-api)
2. [Log options](#log-options)
3. [Shared controls and lifecycle](#shared-controls-and-lifecycle)

### Input, parsing, and API

`byLOGviewer(element, input?, options?)` accepts text, a record, or an array of strings/records. Omitted input uses the target's text. Text splits on CR/LF/CRLF; a trailing newline adds no entry. Empty strings have no entries. JSON object lines are parsed; malformed JSON stays plain text.

A source string beginning with `https://`, `http://`, `/`, `./`, or `../` and containing no whitespace loads a file. Use `{ url: "example.txt" }` for a bare filename. To display a URL string or a single-property `{ url }` record as data, pass `{ sourceType: "text" }` in the options.

```javascript
const viewer = byLOGviewer(target, "./example.txt");
await viewer.ready;
```

Relative URLs resolve against the page. Cross-origin files require CORS. A failed or superseded load resolves `ready` to `false`. Remote files are limited to 30 MiB each.

The default parser recognizes a leading ISO-like timestamp with optional severity, or a leading severity with optional brackets. Supported levels: TRACE, DEBUG, INFO, WARN/WARNING, ERROR, and FATAL/CRITICAL. Other formats stay UNKNOWN; words inside messages are not treated as severity.

Timestamps retain their input text without timezone conversion. Text after the timestamp/severity becomes the message.

Records use `message`/`msg`, `level`/`severity`, and `timestamp`/`time`. Other own properties appear in Details. Missing messages display `(structured entry)`. Object messages/details become indented JSON; bigint values become strings and cycles become `[Circular]`. Original text/record JSON is retained for individual copy and source copy.

`byLOGviewer.parse(entry)` exposes the default single-entry parser and returns `{ message, level, timestamp, details? }`. Invalid entry types throw `TypeError`.

The controller also exposes `append(batch): Promise<boolean>`. Batches are queued in order and committed atomically. A failed batch displays an error, preserves earlier entries, and resolves `false`; later valid batches can recover.

Only the newest `maxEntries` are retained. Calling `append()` after disposal resolves false. The initial `ready` Promise belongs to the initial batch.

```javascript
const logs = byLOGviewer(target, []);
await logs.ready;
const accepted = await logs.append({ level: "info", message: "Upload complete" });
// accepted is false if the batch failed or this instance was disposed.
logs.destroy(); // Call when the host panel is removed.
```

### Log options

| Option | Default | Behavior |
| --- | --- | --- |
| `layout` | `"inline"` | `"inline"` keeps metadata and message together when they fit; `"stacked"` places the message below its timestamp and severity. Invalid values use `"inline"`. |
| `parser` | built-in | Synchronous `(entry, index) => ({ message, level, timestamp, details })`; return null to skip. Index counts committed input entries, including skipped ones. A thrown error discards the batch; `append()` resolves `false`. |
| `search` | `false` | Case-insensitive substring search over source and parsed fields. |
| `autoScroll` | `false` | Show newest matching entries and scroll the internal log region to the bottom after changes. |
| `batchSize` | `200` | Entries shown initially/per Load more, integer 1-1000; invalid values use 200. |
| `maxEntries` | `10000` | Retained history size, integer 1-100000; invalid values use 10000. Oldest entries are discarded. |

Search and exact severity filtering combine with AND. Auto-scroll shows the newest display window; without it, Load more reveals older-to-newer entries.

The viewer does not tail files or open connections. Pass complete entries to `append()`; text chunks are not joined. Supply each stack trace or multiline event as one array string or record. Use `parser` for syslog, custom timestamps, or numeric severity conventions.

Text batches are limited to 10 million characters and 100,000 entries. Parsing/filtering yield; record serialization and rendering each display batch are synchronous. History is bounded by entry count, not bytes; bound individual record sizes in your application. Source copy includes retained hidden entries, but cannot recover discarded history.

### Shared controls and lifecycle

| Option              | Default             | Behavior                                                                                                                                                   |
| ------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `animations`        | `true`              | Animate controls, disclosures and theme backgrounds. Overrides the system motion preference.                                                               |
| `appearAnimation`   | `false`             | Fade the viewer in on each render when `animations` is enabled. Initial rendering remains immediate by default.                                            |
| `toolbar`           | `true`              | Show the viewer header; secondary tools are configured separately.                                                                                         |
| `credits`           | `true`              | Show attribution in the header.                                                                                                                            |
| `displayContainer`  | `true`              | Show the content panel frame and inner horizontal padding. `false` also hides status information.                                                          |
| `statusBar`         | `true`              | Show counts and metadata when `displayContainer` is true. With `statusBar: false`, loading and empty results remain visible; errors always remain visible. |
| `levelFilter`       | `false`             | Show the severity filter.                                                                                                                                  |
| `autoScrollControl` | `false`             | Show the auto-scroll switch; autoScroll also works without it.                                                                                             |
| `copyEntries`       | `false`             | Show a copy button on each entry.                                                                                                                          |
| `details`           | `true`              | Show structured entry details.                                                                                                                             |
| `loadMore`          | `true`              | Load entries in batches; false displays every matching entry.                                                                                              |
| `theme`             | Container           | Initial `"light"` or `"dark"` mode class.                                                                                                                  |
| `palette`           | Container or GitHub | Initial `data-theme` palette, including custom CSS names.                                                                                                  |
| `fontSize`          | Container           | Number in rem or a CSS size such as `"1.25em"` or `"20px"`; bounded to `0.5rem`-`3rem`.                                                                    |
| `themeToggle`       | `true`              | Show the theme toggle.                                                                                                                                     |
| `fontSizeControls`  | `true`              | Show text-size controls.                                                                                                                                   |
| `copyButton`        | `true`              | Show full source copy button.                                                                                                                              |
| `controlsSize`      | `"regular"`         | `"xs"` (0.5rem), `"small"` (0.7rem), `"regular"` (0.875rem), `"large"` (1rem), or `"xl"` (1.25rem); invalid values use `"regular"`.                        |
| `controlsCompact`   | `true`              | Keep credits beside controls; `false` stacks them. Wraps as needed.                                                                                        |
| `controlsPosition`  | `"top"`             | Sticky `"top"` or `"bottom"` toolbar; invalid values use `"top"`.                                                                                          |

The controller exposes `ready`, `setOptions(changes)`, `append()`, and `destroy()`. `ready` resolves `true` after initial rendering, or `false` on a displayed data error or cancellation. Invalid targets/options can throw synchronously.

`ready` describes the initial render only. Await each later `append()` call's returned promise to track that batch.

Re-rendering disposes the previous instance. `destroy()` cancels pending work and clears the target only if the instance still owns it. Duplicate script loads preserve the API. Read its version with `byLOGviewer.VERSION`.

Input is displayed as text, never executed. Style `.byLOGdocument` with `--by-view-bg`, `--by-view-text`, `--by-view-muted`, `--by-view-border`, `--by-view-accent`, `--by-view-alt`, `--by-view-string`, and `--by-view-literal`. The container uses system-ui; source/tree content uses monospace. Override the class or target's inline font/size as needed.

Copy requires clipboard permission in a secure context.

Requires a modern browser with async functions, WeakMap, ES2022 array methods, and CSS variables. The browser suites can run in Chromium, Firefox, and WebKit (see Checks).

`--by-view-content-font` and `--by-view-line-height` set source/tree typography.

The playground disables header-only settings while Viewer header is off, preserving their values. Appearing animation is disabled while Animations is off.

Use `toolbar: false` to hide the header, or disable `credits`, `themeToggle`, `fontSizeControls`, and `copyButton` individually. Content actions such as search and format-specific buttons use their own options.

Controls use monospace by default; override `--by-view-controls-font` to change it.

## Themes

Use `theme` for light or dark mode and `palette` for the color scheme. GitHub is the default palette. Monokai, Solarized and High Contrast are also built in. Load [log.themes.css](log.themes.css) after the base stylesheet for the other palettes.

Options override container settings. Omit an option or pass `null` to keep its current value. Call `setOptions(changes)` on the returned viewer to apply settings immediately. Presentation changes preserve the displayed document. The text controls resize content in `0.125rem` steps. Content padding stays fixed. The document frame, toolbar, and status line keep their size. Reset restores the configured or inherited size. Numeric `fontSize` uses rem. CSS sizes such as `20px` also work within the `0.5rem` to `3rem` range. Invalid appearance values throw `RangeError` before replacing the document.

```html
<div id="viewer" class="dark" data-theme="github"></div>
```

Use **Copy CSS** in the playground to export appearance settings. Set `--by-view-document-bg` for the outer background and `--by-view-container-bg` for panels and controls. Define custom palette variables on the component’s mode class and `[data-theme]` selector. For example:

```css
.byLOGdocument.dark[data-theme="my-ocean"] {
  --by-view-bg: #102a43;
  --by-view-text: #f0f6fc;
}
```

### Palette names

`github`, `monokai`, `solarized`, `high-contrast`, `dracula`, `darcula`, `nord`, `catppuccin`, `catppuccin-frappe`, `catppuccin-macchiato`, `rose-pine`, `rose-pine-moon`, `gruvbox`, `gruvbox-material`, `tokyo-night`, `tokyo-storm`, `tokyo-moon`, `one`, `material`, `material-ocean`, `night-owl`, `synthwave`, `ayu`, `everforest`, `kanagawa`, `selenized`, `vscode`, `monokai-dimmed`, `discord`, `slack`, `bonyur`, `sakura`, `bubblegum`, `candy`, `rose-gold`, `lavender`, `cyberpunk`, `sunset`, `volcano`, `amber`, `terminal`, `paper`, `ink`, `ocean`, `forest`, `mint`, `ice`, `sepia`.

High Contrast text colors target at least [7:1 contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html), with [3:1 contrast for control boundaries and focus cues](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Check contrast again when you override colors.

Legacy integrations can use `#byVIEWtheme` or a detected `log.light.css` / `log.dark.css` link. The toggle keeps its path, query, and hash and updates viewers sharing the link. Explicit container themes stay independent. Separate theme files are no longer shipped; retain your hosted legacy files to use this alternative.

## Checks and releases

Use Node.js 24 LTS and run these commands from the repository root. For playground checks, check out the companion repositories beside this repository using the tags in [the rendering workflow](.github/workflows/rendering.yml).

```sh
npm ci
npx playwright install chromium
npm run test:core
node .github/scripts/build.mjs --tag v0.0.0-local
npm run release:test
```

[CI](.github/workflows/rendering.yml) runs Chromium, Firefox and WebKit by default. Manual runs can target one browser.

The [release workflow](.github/workflows/release.yml) tests the regular and minified ZIPs. Both contain the runtime files, README and license. The build manifest records the version and source commit. The local build writes `dist/assets/` and `dist/RELEASE_NOTES.md`. Use `--offline` for local minification. Publish by pushing a version tag matching the library’s `VERSION` (for example, `v2` for version 2).

Run `npm run verify:package` to pack, install and check this package in a fresh consumer. It prints the tested tarball path and SHA-512. For the first public npm release, verify that the tag and its commit on `main` both passed the release checks before running `npm publish <verified-tarball-path> --access public --ignore-scripts`. For subsequent releases, configure the npm trusted publisher for this repository, workflow `release.yml`, environment `npm`. A matching tag waits for the same commit to pass the release workflow on `main` before publishing the GitHub release and then the verified npm tarball. To retry an unpublished npm version, dispatch the workflow on that tag. The retry requires the same passing checks and a published GitHub release for that commit.

## Related projects

[CODE.view](https://github.com/byuwur/code.view) · [CSV.view](https://github.com/byuwur/csv.view) · [DIFF.view](https://github.com/byuwur/diff.view) · [JSON.view](https://github.com/byuwur/json.view) · [MD.edit](https://github.com/byuwur/md.edit) · [MD.view](https://github.com/byuwur/md.view) · [XML.view](https://github.com/byuwur/xml.view) · [YAML.view](https://github.com/byuwur/yaml.view)

## License

MIT (c) 2026 Andres Trujillo [Mateus] byUwUr. See [LICENSE](LICENSE.md).
