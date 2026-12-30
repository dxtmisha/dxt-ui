import type { ConstrClass } from '@dxtmisha/functional'
import type { MapType } from '@dxtmisha/maps'

import type { ButtonComponentInclude } from '../Button'
import type { MenuComponentInclude } from '../Menu'
import type { ModelEmitsMapType } from '../../types/modelTypes'
import type { MapControlMapTypeOption } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapControlMapTypeComponents
  = ButtonComponentInclude
    & MenuComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapControlMapTypeEmits
  = ModelEmitsMapType
    & {
      /** Emitted when active map layer type changes / Событие смены типа базового слоя карты */
      change: [mapType: MapType]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapControlMapTypeExpose {
  /** Returns active map layer type / Возвращает текущий тип базового слоя карты */
  getMapType: () => MapType
  /** Selects a map layer type / Выбирает тип базового слоя карты */
  setMapType: (mapType: MapType) => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapControlMapTypeSlots {
  /** Custom trigger content in menu mode / Пользовательское содержимое триггера в режиме меню */
  trigger?(props: { mapType: MapType, label: string, disabled: boolean }): any
  /** Custom option label in buttons mode / Пользовательское содержимое кнопки слоя */
  option?(props: MapControlMapTypeOption): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapControlMapTypeClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  button: string
  menu: string
  group: string
  // :classes [!] System label / Системная метка
}
