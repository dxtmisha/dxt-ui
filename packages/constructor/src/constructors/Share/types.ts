import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { ShareNetwork } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ShareComponents = ButtonComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ShareEmits = {
  /** The link is sent to a network or the system dialog / Ссылка отправлена в сеть или системное окно */
  share: [network: ShareNetwork | 'native', url: string]
  /** The link is copied to the clipboard / Ссылка скопирована в буфер обмена */
  copy: [value: string]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ShareExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ShareSlots {
  /** Additional content after the buttons / Дополнительное содержимое после кнопок */
  default?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ShareClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  list: string
  button: string
  status: string
  // :classes [!] System label / Системная метка
}
