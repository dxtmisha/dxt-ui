import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { FieldLabelComponentInclude } from '../FieldLabel'
import type { FieldMessageComponentInclude } from '../FieldMessage'
import type { InputFileDropzoneComponentInclude } from '../InputFileDropzone'
import type { InputFileItemComponentInclude } from '../InputFileItem'

import type { FieldBasicEmits, FieldBasicExpose } from '../../types/fieldTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'

import type { InputFileValue, InputFileValueItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputFileComponents
  = FieldLabelComponentInclude
    & FieldMessageComponentInclude
    & InputFileDropzoneComponentInclude
    & InputFileItemComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputFileEmits = FieldBasicEmits<InputFileValue> & {
  /** Files were added to the list / Файлы добавлены в список */
  add: [items: InputFileValueItem[]]
  /** Files were rejected by maxFileSize or maxlength / Файлы отклонены из-за maxFileSize или maxlength */
  reject: [files: File[]]
  /** A file was removed from the list / Файл удалён из списка */
  delete: [item: InputFileValueItem]
  /** Repeated upload of a file was requested / Запрошена повторная загрузка файла */
  retry: [item: InputFileValueItem]
  /** Crop area of an image was changed / Изменена область кадрирования изображения */
  crop: [item: InputFileValueItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputFileExpose extends FieldBasicExpose<InputFileValue>, ConstrExpose<HTMLDivElement, object> {
  /** Opens the file selection dialog / Открывает диалог выбора файлов */
  open: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputFileSlots extends LabelAlternativeSlots {
  /** Content of the drop zone / Содержимое области сброса */
  default?(props: any): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputFileClasses = {
  main: ConstrClass
  // :classes [!] System label / Системная метка
  dropzone: string
  list: string
  item: string
  // :classes [!] System label / Системная метка
}
