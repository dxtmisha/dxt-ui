import type { ConstrBind } from '@dxtmisha/functional'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { StepsPropsBasic } from './props'

/** Lifecycle status of an individual step / Статус отдельного шага */
export type StepsStatus = 'wait' | 'process' | 'finish' | 'error'

/** Orientation of the Steps component / Ориентация компонента Steps */
export type StepsDirection = 'horizontal' | 'vertical'

/** Configuration of a single step / Конфигурация одного шага */
export type StepsItem<Icon extends IconPropsBasic = IconPropsBasic> = {
  /** Optional stable identifier / Необязательный стабильный идентификатор */
  value?: string | number
  /** Step title / Заголовок шага */
  label: string
  /** Optional detailed description / Необязательное подробное описание */
  description?: string
  /** Optional short caption / Необязательная краткая подпись */
  caption?: string
  /** Custom icon displayed in the indicator / Пользовательская иконка в индикаторе */
  icon?: IconValue<Icon>
  /** Explicit status override / Явное переопределение статуса */
  status?: StepsStatus
  /** Disables interaction with this step / Отключает взаимодействие с шагом */
  disabled?: boolean
}

/** Payload emitted by Steps events / Данные, передаваемые событиями Steps */
export type StepsEventData = {
  /** Zero-based step index / Индекс шага с нуля */
  index: number
  /** Step item configuration / Конфигурация шага */
  item: StepsItem
  /** Effective status of the step / Итоговый статус шага */
  status: StepsStatus
}

/** Context passed to Steps slots / Контекст, передаваемый в слоты Steps */
export type StepsSlotData = {
  /** Zero-based step index / Индекс шага с нуля */
  index: number
  /** Step item configuration / Конфигурация шага */
  item: StepsItem
  /** Effective status of the step / Итоговый статус шага */
  status: StepsStatus
  /** Whether this step is the current active step / Активен ли шаг */
  active: boolean
  /** Whether this step is finished / Завершён ли шаг */
  completed: boolean
  /** Whether this step is disabled / Отключён ли шаг */
  disabled: boolean
  /** Whether clicking this step is allowed / Разрешён ли клик по шагу */
  clickable: boolean
  /** Navigates to this step / Переходит к этому шагу */
  select: () => void
}

/** Component map for including the Steps component / Карта компонентов для подключения компонента Steps */
export type StepsComponentInclude = {
  /** Steps component configuration / Конфигурация компонента Steps */
  steps?: object
}

/** Props used to configure an embedded Steps / Свойства для настройки встроенного Steps */
export type StepsPropsInclude<
  Steps extends StepsPropsBasic = StepsPropsBasic
> = {
  /** Additional attributes for Steps / Дополнительные атрибуты для Steps */
  stepsAttrs?: ConstrBind<Steps>
}
