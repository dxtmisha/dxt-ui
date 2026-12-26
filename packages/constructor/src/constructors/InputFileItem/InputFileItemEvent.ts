import type { ConstrEmit } from '@dxtmisha/functional'

import type { InputFileItemFile } from './InputFileItemFile'

import type { InputFileItemEmits } from './types'
import type { InputFileItemPropsBasic } from './props'

/**
 * Helper class for handling user interaction events in InputFileItem.
 * Dispatches crop, delete, and retry events with the resolved file value.
 *
 * Вспомогательный класс для обработки событий взаимодействия пользователя в InputFileItem.
 * Отправляет события кадрирования, удаления и повтора с актуальным значением файла.
 */
export class InputFileItemEvent {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param file file manager instance getter / геттер экземпляра менеджера файла
   * @param emits event emitter callback / коллбэк отправки событий
   */
  constructor(
    protected readonly props: Readonly<InputFileItemPropsBasic>,
    protected readonly file: () => InputFileItemFile,
    protected readonly emits?: ConstrEmit<InputFileItemEmits>
  ) {
  }

  /**
   * Crop change action handler.
   *
   * Обработчик действия изменения кадрирования.
   */
  readonly onCrop = (): void => {
    this.emits?.('crop', this.file().get())
  }

  /**
   * Delete action handler.
   *
   * Обработчик действия удаления.
   * @param event optional DOM event / необязательное событие DOM
   */
  readonly onDelete = (event?: Event): void => {
    event?.stopPropagation()
    this.emits?.('delete', this.file().get())
  }

  /**
   * Retry action handler.
   *
   * Обработчик действия повтора.
   * @param event optional DOM event / необязательное событие DOM
   */
  readonly onRetry = (event?: Event): void => {
    event?.stopPropagation()
    this.emits?.('retry', this.file().get())
  }
}
