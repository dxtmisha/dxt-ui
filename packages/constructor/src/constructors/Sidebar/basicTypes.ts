/** CSS variable by which the theme keeps the panel always visible / CSS-переменная, которой тема держит панель всегда видимой */
export const __SIDEBAR_STATIC_NAME = '--sys-sidebar-static'

/** Properties passed to the default slot / Свойства, передаваемые в основной слот */
export type SidebarSlotProps = {
  /** Whether the panel is open / Открыта ли панель */
  open: boolean
  /** Whether the screen keeps the panel always visible / Держит ли экран панель всегда видимой */
  static: boolean
  /** Request to close the panel / Запрос на закрытие панели */
  close(): void
  /** Request to switch the panel / Запрос на переключение панели */
  toggle(): void
}
