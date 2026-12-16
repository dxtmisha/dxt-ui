import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { FieldValueEmits } from '../../types/fieldTypes'
import type { LabelSlots } from '../../types/labelTypes'
import type { ModelEmitsFiles } from '../../types/modelTypes'

import type { IconComponentInclude } from '../Icon'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type DropzoneComponents = IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type DropzoneEmits = FieldValueEmits<FileList | undefined> & ModelEmitsFiles

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface DropzoneExpose extends ConstrExpose<HTMLLabelElement, object> {
  /** Open file picker dialog / Открыть диалог выбора файлов */
  open: () => void
  /** Clear selected files / Очистить выбранные файлы */
  clear: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface DropzoneSlots extends LabelSlots, DescriptionSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type DropzoneClasses = {
  /** Main container class / Класс основного контейнера */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  // :classes [!] System label / Системная метка
}
