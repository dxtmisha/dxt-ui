import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmits } from '../../types/modelTypes'
import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { BarsComponentInclude, BarsEmitsInclude } from '../Bars'
import type { ButtonComponentInclude } from '../Button'
import type { ClockDialComponentInclude } from '../ClockDial'
import type { ClockInputComponentInclude } from '../ClockInput/basicTypes'
import type { ClockPeriodComponentInclude } from '../ClockPeriod'
import type { TimePickerEmitsInclude, TimePickerMode, TimePickerView } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TimePickerComponents = ActionsComponentInclude
  & BarsComponentInclude
  & ButtonComponentInclude
  & ClockDialComponentInclude
  & ClockInputComponentInclude
  & ClockPeriodComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TimePickerEmits = ModelEmits<string>
  & ActionsEmitsInclude
  & BarsEmitsInclude
  & TimePickerEmitsInclude

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface TimePickerExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the committed time / Возвращает подтверждённое время */
  getValue(): string | undefined
  /** Returns the draft time / Возвращает черновое время */
  getDraftValue(): string | undefined
  /** Sets both draft and committed time / Устанавливает черновое и подтверждённое время */
  setValue(value?: string): void
  /** Clears the draft only, setValue() clears the committed time / Очищает только черновик, подтверждённое время очищает setValue() */
  clear(): void
  /** Commits the draft and emits confirm / Подтверждает черновик и отправляет confirm */
  confirm(): void
  /** Reverts the draft and emits cancel / Сбрасывает черновик и отправляет cancel */
  cancel(): void
  /** Sets the interaction mode / Задаёт режим взаимодействия */
  setMode(mode: TimePickerMode): void
  /** Toggles between dial and input modes / Переключает между циферблатом и вводом */
  toggleMode(): void
  /** Sets the edited time unit / Задаёт редактируемую единицу времени */
  setView(view: TimePickerView): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface TimePickerSlots {
  /** Custom header content / Пользовательское содержимое заголовка */
  header?(props: { title: string, value: string | undefined }): any
  /** Custom footer replacing default action buttons / Пользовательский подвал вместо кнопок */
  footer?(props: { confirm: () => void, cancel: () => void, isValid: boolean }): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TimePickerClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  bars: string
  header: string
  headerInfo: string
  headerTitle: string
  headerValue: string
  headerPlaceholder: string
  headerAction: string
  content: string
  selector: string
  clockInput: string
  period: string
  dial: string
  actions: string
  // :classes [!] System label / Системная метка
}
