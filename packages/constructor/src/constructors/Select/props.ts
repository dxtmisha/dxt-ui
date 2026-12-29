import type { IconPropsBasic, IconValue } from '../Icon'
import type { FieldPropsBasic, FieldPropsInclude } from '../Field'
import type { FieldLabelPropsBasic } from '../FieldLabel'
import type { FieldMessagePropsBasic } from '../FieldMessage'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { ProgressPropsBasic } from '../Progress'
import type { MenuPropsBasic, MenuPropsInclude } from '../Menu'
import type { SelectValuePropsBasic, SelectValuePropsInclude } from '../SelectValue'

import type { FieldSelectProps } from '../../types/fieldTypes'

type SelectPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

export type SelectPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Field extends FieldPropsBasic = FieldPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic,
  SelectValue extends SelectValuePropsBasic = SelectValuePropsBasic
> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress>
  & FieldSelectProps
  & MenuPropsInclude<Menu>
  & SelectValuePropsInclude<SelectValue>
  & {
    // Value
    /** Whether the value is editable/ Редактируемое ли значение */
    editValue?: boolean

    // Style
    /** Whether to hide the list/ Скрывать ли список */
    hideList?: boolean
    /** Whether to show the search input/ Показывать ли поле поиска */
    showSearch?: boolean
    /** Whether to enable filtering mode/ Включен ли режим фильтрации */
    filterMode?: boolean

    /** Icon for the down arrow/ Иконка для стрелки вниз */
    iconArrowDown?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SelectProps = SelectPropsBasic & SelectPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSelect = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
