/** Supported color theme modes for CMS / Поддерживаемые режимы цветовой темы CMS */
export enum CmsTheme {
  /** Follows the operating system color scheme / Следует цветовой схеме операционной системы */
  auto = 'auto',
  /** Explicit light theme / Светлая тема */
  light = 'light',
  /** Explicit dark theme / Тёмная тема */
  dark = 'dark'
}

/** Resolved effective color theme (light or dark) / Итоговая применённая цветовая тема (светлая или тёмная) */
export type CmsThemeResolved = CmsTheme.light | CmsTheme.dark
