import { type InputFilePropsBasic, defaultsInputFile } from '@dxtmisha/constructor/InputFile'

import type { DropzoneProps } from '../Dropzone'
import type { FieldCounterProps } from '../FieldCounter'
import type { FieldLabelProps } from '../FieldLabel'
import type { FieldMessageProps } from '../FieldMessage'
import type { IconProps } from '../Icon'
import type { InputFileDropzoneProps } from '../InputFileDropzone'
import type { InputFileItemProps } from '../InputFileItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  appearance: ['list', 'compact', 'tile']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  appearance?: 'list' | 'compact' | 'tile'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type InputFileProps = InputFilePropsBasic<
  DropzoneProps,
  FieldCounterProps,
  FieldLabelProps,
  FieldMessageProps,
  IconProps,
  InputFileDropzoneProps,
  InputFileItemProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsInputFile,
  ...{
    // :default [!] System label / Системная метка
    appearance: 'list'
    // :default [!] System label / Системная метка
  }
}
