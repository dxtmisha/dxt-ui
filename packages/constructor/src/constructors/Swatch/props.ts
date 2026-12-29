import type { ConstrBind } from '@dxtmisha/functional'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { ImagePropsBasic } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { ModelProps } from '../../types/modelTypes'
import type { TextUnavailablePropsInclude } from '../../types/textTypes'
import type { SwatchItem, SwatchValue } from './basicTypes'

/** Swatch design token properties / Свойства дизайн-токенов Swatch */
type SwatchPropsToken = {
  // :type [!] System label / Системная метка
  shape?: 'circle' | 'rounded' | 'square' | 'pill'
  wrap?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Swatch component / Базовые свойства компонента Swatch */
export type SwatchPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = AriaLabelPropsInclude
  & EnabledProps
  & LabelProps
  & ModelProps<SwatchValue, SwatchValue>
  & SkeletonPropsInclude
  & TextUnavailablePropsInclude
  & {
    /** Current selected value or values / Текущее выбранное значение или массив значений */
    value?: SwatchValue
    /** Available swatch options / Доступные варианты выбора */
    items?: readonly SwatchItem[]
    /** Enables multi-selection array mode / Включает режим множественного выбора */
    multiple?: boolean
    /** Allows deselecting the active single option / Разрешает сброс выбранного одиночного варианта */
    allowEmpty?: boolean
    /** Displays the currently selected label next to the group label / Показывает название выбранного варианта рядом с заголовком */
    selectedLabelShow?: boolean
    /** Allows clicking out-of-stock swatches (e.g., to preview photo or subscribe) / Разрешает клик по отсутствующим вариантам */
    allowOutOfStockClick?: boolean
    /** Checkmark icon displayed over selected color/image swatches / Иконка галочки на выбранных цветных/фото-образцах */
    iconCheck?: IconValue<Icon>
    /** Additional attributes for embedded Image components / Дополнительные атрибуты встроенных изображений */
    imageAttrs?: ConstrBind<Image>
    /** Additional attributes for embedded Icon components / Дополнительные атрибуты встроенных иконок */
    iconAttrs?: ConstrBind<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SwatchProps = SwatchPropsBasic & SwatchPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSwatch = {
  iconCheck: 'check',
  selectedLabelShow: true,
  ...{
    // :default [!] System label / Системная метка
    shape: 'rounded',
    wrap: true
    // :default [!] System label / Системная метка
  }
}
