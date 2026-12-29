import type { ConstrBind } from '@dxtmisha/functional'

import type { ButtonPropsBasic } from '../Button'
import type { CellPropsBasic } from '../Cell'
import type { CheckboxPropsBasic } from '../Checkbox'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { PricePropsBasic, PricePropsInclude } from '../Price'
import type { QuantityPropsBasic, QuantityPropsInclude } from '../Quantity'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { DescriptionProps } from '../../types/descriptionTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { ModelUpdateHandler } from '../../types/modelTypes'
import type {
  TextDeletePropsInclude,
  TextFavoritePropsInclude,
  TextQuantityPropsInclude,
  TextSelectItemPropsInclude,
  TextUnavailablePropsInclude
} from '../../types/textTypes'

/** CartItem design token properties / Свойства дизайн-токенов CartItem */
type CartItemPropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  disabled?: boolean
  readonly?: boolean
  selected?: boolean
  unavailable?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the CartItem component / Базовые свойства компонента CartItem */
export type CartItemPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Cell extends CellPropsBasic = CellPropsBasic,
  Checkbox extends CheckboxPropsBasic = CheckboxPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic,
  Price extends PricePropsBasic = PricePropsBasic,
  Quantity extends QuantityPropsBasic = QuantityPropsBasic
> = AriaLabelPropsInclude
  & DescriptionProps
  & EnabledProps
  & EventClickProps
  & ImagePropsInclude<Image>
  & LabelProps
  & PricePropsInclude<Price>
  & QuantityPropsInclude<Quantity>
  & SkeletonPropsInclude
  & TextDeletePropsInclude
  & TextFavoritePropsInclude
  & TextQuantityPropsInclude
  & TextSelectItemPropsInclude
  & TextUnavailablePropsInclude
  & {
    // Content
    /** Weight, package size, or short variant metadata / Вес, фасовка или краткие метаданные варианта */
    meta?: string
    /** Availability or status text (falls back to unavailable text when unavailable is true) / Текст статуса или наличия (при unavailable используется текст по умолчанию) */
    status?: string
    /** Unit suffix displayed for read-only quantity summary (e.g. "pcs", "kg") / Суффикс единицы для статичного отображения количества (например «шт», «кг») */
    unit?: string
    /** Language for number and price formatting / Язык форматирования чисел и цен */
    language?: string

    // Status & behavior
    /** Displays a selection checkbox in the leading area / Отображает чекбокс выбора в левой области */
    selectable?: boolean
    /** Whether the cart item is selected / Выбрана ли позиция в корзине */
    selected?: boolean
    /** Displays the remove button when not readonly / Отображает кнопку удаления в редактируемом режиме */
    removable?: boolean
    /** Displays the favorite toggle button / Отображает кнопку добавления в избранное */
    favoriteShow?: boolean
    /** Whether the cart item is marked as favorite / Отмечена ли позиция как избранная */
    favorite?: boolean
    /** Shows a divider between adjacent cart items / Показывает разделитель между соседними позициями */
    divider?: boolean
    /** Compact row layout for checkout and order summary / Компактный режим строки для чекаута и итогов заказа */
    compact?: boolean
    /** Marks the item as out of stock or unavailable / Отмечает позицию как недоступную */
    unavailable?: boolean

    // Icons
    /** Icon for the remove button / Иконка кнопки удаления */
    iconDelete?: IconValue<Icon>
    /** Icon for the inactive favorite button / Иконка неактивной кнопки избранного */
    iconFavorite?: IconValue<Icon>
    /** Icon for the active favorite button / Иконка активной кнопки избранного */
    iconFavoriteActive?: IconValue<Icon>

    // Structure & child bindings
    /** HTML tag of the root element / HTML-тег корневого элемента */
    tag?: string
    /** Additional attributes for the embedded Cell component / Дополнительные атрибуты встроенного компонента Cell */
    cellAttrs?: ConstrBind<Cell>
    /** Additional attributes for the selection Checkbox component / Дополнительные атрибуты чекбокса выбора */
    checkboxAttrs?: ConstrBind<Checkbox>
    /** Additional attributes for the favorite Button component / Дополнительные атрибуты кнопки избранного */
    buttonFavoriteAttrs?: ConstrBind<Button>
    /** Additional attributes for the remove Button component / Дополнительные атрибуты кнопки удаления */
    buttonRemoveAttrs?: ConstrBind<Button>
  }
  & {
    // Model handlers
    /** Handler for v-model:quantity updates / Обработчик обновлений v-model:quantity */
    'onUpdate:quantity'?: ModelUpdateHandler<number>
    /** Handler for v-model:selected updates / Обработчик обновлений v-model:selected */
    'onUpdate:selected'?: ModelUpdateHandler<boolean>
    /** Handler for v-model:favorite updates / Обработчик обновлений v-model:favorite */
    'onUpdate:favorite'?: ModelUpdateHandler<boolean>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CartItemProps = CartItemPropsBasic & CartItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCartItem = {
  tag: 'article',
  divider: true,
  removable: true,
  iconDelete: 'delete',
  iconFavorite: 'favorite_border',
  iconFavoriteActive: 'favorite',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
