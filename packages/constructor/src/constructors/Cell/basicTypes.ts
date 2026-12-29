import type { ConstrBind } from '@dxtmisha/functional'

import type { CaptionProps, CaptionSlots } from '../../types/captionTypes'
import type { DescriptionProps, DescriptionSlots } from '../../types/descriptionTypes'
import type { LabelAlternativeSlots, LabelProps } from '../../types/labelTypes'

import type { IconPropsBasic, IconTrailingPropsInclude } from '../Icon'

import type { CellPropsBasic } from './props'

/**
 * CSS class names for Cell sub-elements /
 * Имена CSS классов для под-элементов Cell
 */
export type CellClassesSub = {
  /** Label element class / Класс элемента метки */
  label: string
  /** Description element class / Класс элемента описания */
  description: string
  /** Caption element class / Класс элемента подписи */
  caption: string
  /** Leading slot container class / Класс контейнера ведущего слота */
  leading: string
  /** Trailing element class / Класс завершающего элемента */
  trailing: string
}

/**
 * Component map for including Cell /
 * Карта компонентов для подключения Cell
 */
export type CellComponentInclude = {
  /** Cell component key / Ключ компонента Cell */
  cell?: object
}

/**
 * Type describing available slots /
 * Тип, описывающий доступные слоты
 */
export interface CellSlotsInclude extends LabelAlternativeSlots,
  DescriptionSlots,
  CaptionSlots {
  /** Slot for elements on the left / Слот для элементов слева */
  leading?(props: CellClassesSub): any

  /** Slot for elements on the right / Слот для элементов справа */
  trailing?(props: CellClassesSub): any

  /** Slot for the main body content / Слот для основного контента тела */
  body?(props: CellClassesSub): any
}

/**
 * Type for including Cell properties /
 * Тип для подключения свойств Cell
 */
export type CellPropsInclude<
  Icon extends IconPropsBasic = IconPropsBasic,
  Cell extends CellPropsBasic = CellPropsBasic
> = LabelProps
  & DescriptionProps
  & CaptionProps
  & IconTrailingPropsInclude<Icon>
  & {
    /** Additional attributes for the cell component / Дополнительные атрибуты для компонента ячейки */
    cellAttrs?: ConstrBind<Cell>
  }
