/*
 * File: pkg/index.d.mts
 * Desc: Declares the public options, input values and instance API.
 * Deps: None.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */

export interface URLSource {
  url: string;
}

export type Palette =
  | "github"
  | "monokai"
  | "solarized"
  | "high-contrast"
  | "dracula"
  | "darcula"
  | "nord"
  | "catppuccin"
  | "catppuccin-frappe"
  | "catppuccin-macchiato"
  | "rose-pine"
  | "rose-pine-moon"
  | "gruvbox"
  | "gruvbox-material"
  | "tokyo-night"
  | "tokyo-storm"
  | "tokyo-moon"
  | "one"
  | "material"
  | "material-ocean"
  | "night-owl"
  | "synthwave"
  | "ayu"
  | "everforest"
  | "kanagawa"
  | "selenized"
  | "vscode"
  | "monokai-dimmed"
  | "discord"
  | "slack"
  | "bonyur"
  | "sakura"
  | "bubblegum"
  | "candy"
  | "rose-gold"
  | "lavender"
  | "cyberpunk"
  | "sunset"
  | "volcano"
  | "amber"
  | "terminal"
  | "paper"
  | "ink"
  | "ocean"
  | "forest"
  | "mint"
  | "ice"
  | "sepia"
  | (string & {});

export type Entry = string | Record<string, unknown>;
export interface ParsedEntry {
  message?: unknown;
  level?: unknown;
  timestamp?: unknown;
  details?: unknown;
}
export type Value = Entry | readonly Entry[] | URLSource;

export interface Options {
  /** Treat URL-shaped strings as literal content. */
  sourceType?: "auto" | "text";
  /** @default "inline" */
  layout?: "inline" | "stacked";
  /** @default built-in */
  parser?: (entry: Entry, index: number) => ParsedEntry | null;
  /** @default false */
  search?: boolean;
  /** @default false */
  autoScroll?: boolean;
  /** @default 200 */
  batchSize?: number;
  /** @default 10000 */
  maxEntries?: number;
  /** @default true */
  animations?: boolean;
  /** @default false */
  appearAnimation?: boolean;
  /** @default true */
  toolbar?: boolean;
  /** @default true */
  credits?: boolean;
  /** @default true */
  displayContainer?: boolean;
  /** @default true */
  statusBar?: boolean;
  /** @default false */
  levelFilter?: boolean;
  /** @default false */
  autoScrollControl?: boolean;
  /** @default false */
  copyEntries?: boolean;
  /** @default true */
  details?: boolean;
  /** @default true */
  loadMore?: boolean;
  /** @default Container */
  theme?: "light" | "dark" | null;
  /** @default Container or GitHub */
  palette?: Palette | null;
  /** @default Container */
  fontSize?: number | string | null;
  /** @default true */
  themeToggle?: boolean;
  /** @default true */
  fontSizeControls?: boolean;
  /** @default true */
  copyButton?: boolean;
  /** @default "regular" */
  controlsSize?: "xs" | "small" | "regular" | "large" | "xl";
  /** @default true */
  controlsCompact?: boolean;
  /** @default "top" */
  controlsPosition?: "top" | "bottom";
}

export interface Controller {
  readonly ready: Promise<boolean>;
  setOptions(changes: Options): void | Promise<boolean>;
  append(batch: Entry | readonly Entry[]): Promise<boolean>;
  destroy(): void;
}

export const byLOGviewer: {
  (host: HTMLElement, value?: Value, options?: Options): Controller;
  readonly VERSION: string;
  readonly initialized: true;
  parse(entry: Entry): ParsedEntry & { level: string; timestamp: unknown; message: unknown };
};
export default byLOGviewer;

export interface Instance {
  readonly ready: Promise<boolean>;
  readonly api: Controller;
  update(value: Value | undefined, options?: Options): Promise<boolean>;
  destroy(): void;
}

/** Replaces an earlier instance on this host. Each update supplies a complete options snapshot. */
export function createInstance(host: HTMLElement, value?: Value, options?: Options): Instance;
