import type { InputFileItemStatusType } from '../InputFileItem'
import type { ProgressPropsInclude } from '../Progress'

import type { FieldFileValue } from '../../types/fieldTypes'

/**
 * One file of the InputFile value: file data and its upload state.
 *
 * Один файл в значении InputFile: данные файла и состояние его загрузки.
 */
export type InputFileValueItem = FieldFileValue & {
  /** Upload status shown on the list item / Статус загрузки, отображаемый в элементе списка */
  status?: InputFileItemStatusType

  /** Upload progress: `true` for indeterminate or progress settings / Прогресс загрузки: `true` для неопределённого или настройки прогресса */
  loading?: ProgressPropsInclude['loading']
}

/** InputFile value: list of files / Значение InputFile: список файлов */
export type InputFileValue = InputFileValueItem[]
