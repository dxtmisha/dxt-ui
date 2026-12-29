import type { ConstrBind } from '@dxtmisha/functional'

import type { LabelProps } from '../../types/labelTypes'
import type { DescriptionProps } from '../../types/descriptionTypes'

import type { IconLitePropsInclude, IconPropsBasic, IconValue } from '../Icon'
import type { CellPropsBasic } from '../Cell'
import type {
  MotionTransformHeadingLevel,
  MotionTransformPropsBasic,
  MotionTransformPropsInclude
} from '../MotionTransform'

import type { ModelPropsOpen } from '../../types/modelTypes'
import type { SchemaPropsInclude } from '../../types/schemaTypes'

/**
 * Token properties for Accordion.
 *
 * Токен-свойства для Accordion.
 */
type AccordionPropsToken = {
  // :type [!] System label / Системная метка
  divider?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Base properties for Accordion.
 *
 * Базовые свойства для Accordion.
 */
export type AccordionPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Cell extends CellPropsBasic = CellPropsBasic,
  MotionTransform extends MotionTransformPropsBasic = MotionTransformPropsBasic
> = LabelProps
  & DescriptionProps
  & IconLitePropsInclude<Icon>
  & MotionTransformPropsInclude<MotionTransform>
  & ModelPropsOpen
  & SchemaPropsInclude
  & {
    // Style
    /** Icon for the dropdown indicator / Иконка для индикатора раскрывающегося списка */
    iconArrowDown?: IconValue<Icon>

    /** Additional attributes for the header cell component / Дополнительные атрибуты для компонента ячейки заголовка */
    cellAttrs?: ConstrBind<Cell>

    /** Heading level of the header for assistive technologies; match the page outline / Уровень заголовка шапки для вспомогательных технологий; задаётся по структуре страницы */
    headingLevel?: MotionTransformHeadingLevel

    /** Group identifier for mutually exclusive auto-closing / Идентификатор группы для взаимоисключающего автозакрытия */
    group?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type AccordionProps = AccordionPropsBasic & AccordionPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsAccordion = {
  clickOpen: true,
  autoClose: true,
  ...{
    // :default [!] System label / Системная метка
    divider: true
    // :default [!] System label / Системная метка
  }
}
