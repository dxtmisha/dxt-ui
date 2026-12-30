import type { ConstrBind } from '@dxtmisha/functional'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextCompletedPropsInclude,
  TextErrorPropsInclude,
  TextNavigationPropsInclude
} from '../../types/textTypes'
import type { StepsItem, StepsStatus } from './basicTypes'

/** Steps design token properties / Свойства дизайн-токенов Steps */
type StepsPropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'horizontal' | 'vertical'
  labelPlacement?: 'horizontal' | 'vertical'
  clickable?: boolean
  dot?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Steps component / Базовые свойства компонента Steps */
export type StepsPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = AriaLabelPropsInclude
  & EnabledProps
  & ModelProps<number, number>
  & SkeletonPropsInclude
  & TextCompletedPropsInclude
  & TextErrorPropsInclude
  & TextNavigationPropsInclude
  & {
    /** Current zero-based active step index / Текущий индекс активного шага (с нуля) */
    value?: number
    /** Steps configuration list / Список шагов */
    items?: readonly StepsItem<Icon>[]
    /** Status override for the current active step / Переопределение статуса текущего активного шага */
    status?: StepsStatus
    /** Restricts clicking to already reached steps (index <= current) / Разрешает клик только по пройденным шагам */
    linear?: boolean
    /** Icon displayed for finished steps / Иконка завершённого шага */
    iconFinish?: IconValue<Icon>
    /** Icon displayed for error steps / Иконка шага с ошибкой */
    iconError?: IconValue<Icon>
    /** Additional attributes for embedded Icon components / Дополнительные атрибуты встроенных иконок */
    iconAttrs?: ConstrBind<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type StepsProps = StepsPropsBasic & StepsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSteps = {
  value: 0,
  iconFinish: 'check',
  iconError: 'close',
  ...{
    // :default [!] System label / Системная метка
    direction: 'horizontal',
    labelPlacement: 'horizontal'
    // :default [!] System label / Системная метка
  }
}
