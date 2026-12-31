import type { DropzonePropsBasic, DropzonePropsInclude } from '../Dropzone'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { FieldLabelPropsBasic, FieldLabelPropsInclude } from '../FieldLabel'
import type { FieldMessagePropsBasic, FieldMessagePropsInclude } from '../FieldMessage'
import type { IconPropsBasic } from '../Icon'
import type { InputFileDropzonePropsBasic, InputFileDropzonePropsInclude } from '../InputFileDropzone'
import type { InputFileItemPropsBasic, InputFileItemPropsInclude } from '../InputFileItem'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { EnabledProps } from '../../types/enabledTypes'
import type { FieldInputFileProps } from '../../types/fieldTypes'
import type { ModelProps } from '../../types/modelTypes'
import type { TextFileLimitPropsInclude, TextFileWordsPropsInclude } from '../../types/textTypes'

import type { InputFileValue } from './basicTypes'

type InputFilePropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  appearance?: 'list' | 'compact' | 'tile'
  // :type [!] System label / Системная метка
}

/** Type describing basic properties / Тип, описывающий базовые свойства */
export type InputFilePropsBasic<
  Dropzone extends DropzonePropsBasic = DropzonePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  InputFileDropzone extends InputFileDropzonePropsBasic = InputFileDropzonePropsBasic,
  InputFileItem extends InputFileItemPropsBasic = InputFileItemPropsBasic
> = DropzonePropsInclude<Icon, Dropzone>
  & EnabledProps
  & Omit<FieldInputFileProps<InputFileValue>, 'minlength'>
  & FieldLabelPropsInclude<FieldLabel, FieldCounter>
  & FieldMessagePropsInclude<FieldMessage, FieldCounter>
  & InputFileDropzonePropsInclude<InputFileDropzone>
  & InputFileItemPropsInclude<InputFileItem>
  & ModelProps<InputFileValue>
  & SkeletonPropsInclude
  & TextFileLimitPropsInclude
  & TextFileWordsPropsInclude
  & {
    /** Whether images in the list can be cropped / Можно ли кадрировать изображения в списке */
    crop?: boolean

    /** Whether to ask for confirmation before deleting a file / Запрашивать ли подтверждение перед удалением файла */
    confirmDelete?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputFileProps = InputFilePropsBasic & InputFilePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputFile = {
  /** Several files can be selected / Можно выбрать несколько файлов */
  multiple: true,
  /** Deletion is confirmed by a dialog / Удаление подтверждается диалогом */
  confirmDelete: true,
  ...{
    // :default [!] System label / Системная метка
    appearance: 'list'
    // :default [!] System label / Системная метка
  }
}
