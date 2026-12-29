import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { ButtonPropsBasic } from '../Button'
import type { FormattedNumberPropsBasic, FormattedNumberPropsInclude } from '../FormattedNumber'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { MaskPropsBasic } from '../Mask'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { QuantityInputMode } from './basicTypes'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextAddToCartPropsInclude,
  TextDecrementPropsInclude,
  TextDeletePropsInclude,
  TextIncrementPropsInclude,
  TextQuantityPropsInclude
} from '../../types/textTypes'

/** Quantity design token properties / Свойства дизайн-токенов Quantity */
type QuantityPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  alwaysOpen?: boolean
  editable?: boolean
  block?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Quantity component / Базовые свойства компонента Quantity */
export type QuantityPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  FormattedNumber extends FormattedNumberPropsBasic = FormattedNumberPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Mask extends MaskPropsBasic = MaskPropsBasic
> = AriaLabelPropsInclude
  & EnabledProps
  & FormattedNumberPropsInclude<FormattedNumber>
  & ModelProps<NumberOrString, number>
  & SkeletonPropsInclude
  & TextAddToCartPropsInclude
  & TextDecrementPropsInclude
  & TextDeletePropsInclude
  & TextIncrementPropsInclude
  & TextQuantityPropsInclude
  & {
    // Value
    /** Current quantity value / Текущее значение количества */
    value?: NumberOrString
    /** Minimum allowed quantity / Минимально допустимое количество */
    min?: NumberOrString
    /** Maximum allowed quantity / Максимально допустимое количество */
    max?: NumberOrString
    /** Step size for increment and decrement (supports decimals) / Шаг увеличения и уменьшения (поддерживает дробные числа) */
    step?: NumberOrString
    /** Measurement unit code passed to FormattedNumber (e.g. "kilogram", "gram") / Код единицы измерения для FormattedNumber (например «kilogram», «gram») */
    unit?: string
    /** Language for number formatting / Язык форматирования числа */
    language?: string

    // Status
    /** Allows dropping the quantity to zero and shows the delete icon at the last step / Разрешает сброс количества в ноль и показывает иконку удаления на последнем шаге */
    removable?: boolean
    /** Keeps the minus/plus controls visible even when the value is zero / Оставляет кнопки «− / +» видимыми даже при нулевом значении */
    alwaysOpen?: boolean
    /** Enables manual numeric entry via keyboard in the value area / Включает ручной ввод числа с клавиатуры в области значения */
    editable?: boolean
    /** Stretches the control to the full width of its container / Растягивает компонент на всю ширину контейнера */
    block?: boolean
    /** Hides the visible label on the collapsed add-to-cart button (keeps it as aria-label) / Скрывает видимый текст на кнопке добавления в корзину (сохраняет его в aria-label) */
    labelHide?: boolean

    // Text
    /** Text before the quantity value / Текст перед значением количества */
    prefix?: string
    /** Text after the quantity value, e.g. "kg" or "pcs" / Текст после значения количества, например «кг» или «шт» */
    suffix?: string

    // Icon
    /** Icon of the add-to-cart button / Иконка кнопки добавления в корзину */
    iconAdd?: IconValue<Icon>
    /** Icon of the decrement button / Иконка кнопки уменьшения */
    iconDecrement?: IconValue<Icon>
    /** Icon of the decrement button at the remove threshold / Иконка кнопки уменьшения на границе удаления */
    iconDelete?: IconValue<Icon>
    /** Icon of the increment button / Иконка кнопки увеличения */
    iconIncrement?: IconValue<Icon>

    // Style & attributes
    /** Additional attributes for the add-to-cart button / Дополнительные атрибуты кнопки добавления в корзину */
    buttonAddAttrs?: ConstrBind<Button>
    /** Additional attributes for the decrement/delete button / Дополнительные атрибуты кнопки уменьшения/удаления */
    buttonDecrementAttrs?: ConstrBind<Button>
    /** Additional attributes for the increment button / Дополнительные атрибуты кнопки увеличения */
    buttonIncrementAttrs?: ConstrBind<Button>
    /** Additional attributes for the editable input element / Дополнительные атрибуты поля ручного ввода */
    inputAttrs?: ConstrBind
    /** Explicit virtual keyboard mode override (auto-inferred as "numeric" or "decimal" by default) / Явное переопределение режима мобильной клавиатуры (по умолчанию определяется как «numeric» или «decimal») */
    inputMode?: QuantityInputMode
    /** Additional attributes for the embedded Mask component / Дополнительные атрибуты встроенного компонента Mask */
    maskAttrs?: ConstrBind<Mask>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type QuantityProps = QuantityPropsBasic & QuantityPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsQuantity = {
  min: 0,
  step: 1,
  removable: true,
  iconAdd: 'add_shopping_cart',
  iconDecrement: 'remove',
  iconDelete: 'delete',
  iconIncrement: 'add',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
