import type { CmsTheme } from '../../types/cmsThemeTypes'

/** Emitted events for `CmsThemeSwitch` / События, генерируемые `CmsThemeSwitch` */
export type CmsThemeSwitchEmits = {
  /** Emitted when the user selects a new theme mode / Событие выбора нового режима темы */
  change: [theme: CmsTheme]
}

/** Available slots for `CmsThemeSwitch` / Доступные слоты `CmsThemeSwitch` */
export interface CmsThemeSwitchSlots {}

/** Input props for `CmsThemeSwitch` / Входные свойства `CmsThemeSwitch` */
export interface CmsThemeSwitchProps {
  /** Disables theme switching controls / Блокирует переключение темы */
  disabled?: boolean
}

/** Default prop values for `CmsThemeSwitch` / Значения свойств по умолчанию для `CmsThemeSwitch` */
export const CmsThemeSwitchDefaults: CmsThemeSwitchProps = {
  disabled: false
}
