import type { ConstrEmit } from '@dxtmisha/functional'

import type { FieldEventInclude } from '../../classes/Field/FieldEventInclude'

import type { CropAreaCoordinator } from '../CropArea'
import type { InputFileDropzoneInclude } from '../InputFileDropzone'
import type { InputFileFiles } from './InputFileFiles'

import type { InputFileValueItem } from './basicTypes'
import type { InputFileEmits } from './types'

/**
 * Class for handling user actions in InputFile: adding, removing, retrying and cropping files.
 *
 * Класс для обработки действий пользователя в InputFile: добавления, удаления, повтора и кадрирования файлов.
 */
export class InputFileEvent {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param dropzone drop zone include getter / геттер подключения области сброса
   * @param event field event controller getter / геттер контроллера событий поля
   * @param files file list manager getter / геттер менеджера списка файлов
   * @param focusItem moves focus to the file at a position / переводит фокус на файл в позиции
   * @param emits event emitter function / функция отправки событий
   */
  constructor(
    protected readonly dropzone: () => InputFileDropzoneInclude,
    protected readonly event: () => FieldEventInclude,
    protected readonly files: () => InputFileFiles,
    protected readonly focusItem: (index: number) => void,
    protected readonly emits?: ConstrEmit<InputFileEmits>
  ) {
  }

  /**
   * Adds selected or dropped files to the value. The value is updated before `add` is emitted,
   * so a `v-model` already contains the new items when the handler runs.
   *
   * Добавляет выбранные или сброшенные файлы в значение. Значение обновляется до отправки `add`,
   * поэтому `v-model` уже содержит новые элементы, когда выполняется обработчик.
   * @param files selected files / выбранные файлы
   */
  readonly onAdd = (files: File[]): void => {
    if (!this.event().isEnabled()) {
      return
    }

    const { list, added, rejected } = this.files().add(files)

    if (added.length > 0) {
      this.event().onValue(list)
      this.emits?.('add', this.files().getByItems(added))
    }

    if (rejected.length > 0) {
      this.onReject(rejected)
    }
  }

  /**
   * Saves new crop coordinates of an image.
   *
   * Сохраняет новые координаты кадрирования изображения.
   * @param item changed item / изменяемый элемент
   * @param crop crop coordinates / координаты кадрирования
   */
  readonly onCrop = (item: InputFileValueItem, crop?: CropAreaCoordinator): void => {
    if (!this.event().isEnabled()) {
      return
    }

    const result = this.files().setCrop(item, crop)

    if (result) {
      this.event().onValue(result.list)

      const changed = this.files().list[result.index]

      if (changed) {
        this.emits?.('crop', changed)
      }
    }
  }

  /**
   * Removes a file from the value.
   *
   * Удаляет файл из значения.
   * @param item removed item / удаляемый элемент
   */
  readonly onDelete = (item: InputFileValueItem): void => {
    if (!this.event().isEnabled()) {
      return
    }

    const index = this.files().getIndex(item)
    const list = this.files().remove(item)

    if (list) {
      this.event().onValue(list)
      this.emits?.('delete', item)
      this.focusItem(index)
    }
  }

  /**
   * Reports files that were not added.
   *
   * Сообщает о файлах, которые не были добавлены.
   * @param files rejected files / отклонённые файлы
   */
  readonly onReject = (files: File[]): void => {
    this.emits?.('reject', files)
  }

  /**
   * Requests a repeated upload of a file.
   *
   * Запрашивает повторную загрузку файла.
   * @param item list item / элемент списка
   */
  readonly onRetry = (item: InputFileValueItem): void => {
    if (this.event().isEnabled()) {
      // The position is read before `retry`, because its handler may replace the item
      const index = this.files().getIndex(item)

      this.emits?.('retry', item)
      this.focusItem(index)
    }
  }

  /**
   * Opens the file selection dialog.
   *
   * Открывает диалог выбора файлов.
   */
  readonly open = (): void => {
    if (this.event().isEnabled()) {
      this.dropzone().expose.open()
    }
  }
}
