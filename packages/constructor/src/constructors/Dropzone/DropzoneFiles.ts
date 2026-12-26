// ai-none

import { shallowRef, toRaw, watch } from 'vue'
import {
  DesignLifecycleAbstract,
  isFunction,
  type ConstrEmit
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'
import type { FieldValidationItem } from '../../types/fieldTypes'
import type { DropzoneInput } from './DropzoneInput'
import type { DropzoneProps } from './props'
import type { DropzoneEmits } from './types'

/**
 * Class for managing selected or dropped files, synchronizing external v-model file props,
 * and emitting file change events in Dropzone.
 *
 * Класс для управления выбранными или сброшенными файлами, синхронизации внешних свойств файлов v-model
 * и отправки событий изменения файлов в Dropzone.
 */
export class DropzoneFiles extends DesignLifecycleAbstract {
  /**
   * Checks whether external file model properties (`modelFiles` or `files`) are provided.
   *
   * Проверяет, заданы ли внешние свойства модели файлов (`modelFiles` или `files`).
   * @param props dropzone properties / свойства области загрузки
   * @returns true if external file props are defined / true, если внешние свойства файлов заданы
   */
  static is(props?: Readonly<DropzoneProps>): boolean {
    return props?.modelFiles !== undefined
      || props?.files !== undefined
  }

  /**
   * Constructor for DropzoneFiles.
   *
   * Конструктор для DropzoneFiles.
   * @param props input properties / входные свойства
   * @param input getter returning file input element helper / функция, возвращающая помощник элемента ввода файлов
   * @param model getter returning model synchronization controller / функция, возвращающая контроллер синхронизации модели
   * @param emits event callback function / функция вызова событий
   */
  constructor(
    protected readonly props?: Readonly<DropzoneProps>,
    protected readonly input?: () => DropzoneInput,
    protected readonly model?: () => ModelInclude<FileList | undefined>,
    protected readonly emits?: ConstrEmit<DropzoneEmits>
  ) {
    super()

    const externalFiles = this.getFilesProp()

    if (externalFiles !== undefined) {
      this.item.value = externalFiles
    }
  }

  /** Reactive shallow ref storing selected or dropped files / Реактивная поверхностная ссылка для хранения выбранных или сброшенных файлов */
  readonly item = shallowRef<FileList | undefined>(undefined)

  /**
   * Synchronizes pre-populated external model files on mount and watches external prop updates.
   *
   * Синхронизирует предзаполненные внешние файлы модели при монтировании и отслеживает обновления внешних свойств.
   */
  override readonly onMounted = (): void => {
    const externalFiles = this.getFilesProp()

    if (externalFiles !== undefined) {
      this.item.value = externalFiles
      this.input?.().setFiles(externalFiles)
    }

    this.stopWatch()

    if (this.props) {
      this.registerWatch(
        watch(
          () => this.getFilesProp(),
          this.syncFromProps
        )
      )
    }
  }

  /**
   * Returns current file list.
   *
   * Возвращает текущий список файлов.
   * @returns file list or undefined / список файлов или undefined
   */
  get(): FileList | undefined {
    return this.item.value
  }

  /**
   * Sets new file list and triggers change, input, and model update events.
   *
   * Устанавливает новый список файлов и вызывает события изменения, ввода и обновления модели.
   * @param files file list / список файлов
   * @param event DOM event / DOM-событие
   */
  set(files?: FileList, event?: Event): void {
    const rawFiles = files ? toRaw(files) : undefined
    const isChanged = this.item.value !== rawFiles

    this.item.value = rawFiles
    this.emit(event)

    if (isChanged) {
      this.model?.().emit(rawFiles)
    }
  }

  /**
   * Clears selected files.
   *
   * Очищает выбранные файлы.
   */
  clear(): void {
    this.set(undefined)
  }

  /**
   * Generates validation data item for event emission.
   *
   * Генерирует элемент данных валидации для отправки событий.
   * @returns validation item data / данные элемента валидации
   */
  protected getData(): FieldValidationItem<FileList | undefined> {
    const isFull = Boolean(this.item.value && this.item.value.length > 0)

    return {
      status: true,
      isFull,
      value: this.item.value,
      valueInput: this.item.value
    }
  }

  /**
   * Resolves external file list from `modelFiles` or `files` properties.
   *
   * Разрешает внешний список файлов из свойств `modelFiles` или `files`.
   * @returns external file list or undefined / внешний список файлов или undefined
   */
  protected getFilesProp(): FileList | undefined {
    const externalFiles = this.props?.modelFiles ?? this.props?.files

    return externalFiles ? toRaw(externalFiles) : undefined
  }

  /**
   * Emits change and input events with current files.
   *
   * Отправляет события change и input с текущими файлами.
   * @param event DOM event / DOM-событие
   */
  protected emit(event?: Event): void {
    if (isFunction(this.emits)) {
      const data = this.getData()

      if (event) {
        this.emits('input', event, data)
        this.emits('change', event, data)
      }

      this.emits('inputLite', data)
      this.emits('changeLite', data)
    }
  }

  /**
   * Synchronizes internal state and native file input when external `modelFiles` or `files` prop changes.
   *
   * Синхронизирует внутреннее состояние и нативный файловый инпут при изменении внешних свойств `modelFiles` или `files`.
   * @param externalFiles new external file list / новый внешний список файлов
   */
  protected readonly syncFromProps = (externalFiles: FileList | undefined): void => {
    if (this.item.value !== externalFiles) {
      this.item.value = externalFiles
      this.input?.().setFiles(externalFiles)
    }
  }
}
