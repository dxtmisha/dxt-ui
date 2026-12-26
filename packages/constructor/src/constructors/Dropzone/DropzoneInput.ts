// ai-none

import { mergeProps, shallowRef, toRaw } from 'vue'
import {
  createFileList,
  getObjectNoUndefined,
  isFilled,
  isFunction,
  setElementValue,
  type ConstrBind,
  type ConstrEmit
} from '@dxtmisha/functional'

import type { DropzoneEvents } from './DropzoneEvents'
import type { DropzoneFiles } from './DropzoneFiles'
import type { DropzoneProps } from './props'
import type { DropzoneEmits } from './types'

/**
 * Class for managing the native file input element, its bindings, file filtering, and DOM interactions in Dropzone.
 *
 * Класс для управления нативным элементом ввода файлов, его привязками, фильтрацией файлов и DOM-взаимодействиями в Dropzone.
 */
export class DropzoneInput {
  /**
   * Constructor for DropzoneInput.
   *
   * Конструктор для DropzoneInput.
   * @param props input properties / входные свойства
   * @param events getter returning drag-and-drop events manager / функция, возвращающая менеджер событий перетаскивания
   * @param files getter returning file manager / функция, возвращающая менеджер файлов
   * @param emits event emitter function / функция испускания событий
   * @param descriptionId optional getter returning the description element ID for `aria-describedby` / необязательная функция, возвращающая ID элемента описания для `aria-describedby`
   */
  constructor(
    protected readonly props: Readonly<DropzoneProps>,
    protected readonly events: () => DropzoneEvents,
    protected readonly files: () => DropzoneFiles,
    protected readonly emits?: ConstrEmit<DropzoneEmits>,
    protected readonly descriptionId?: () => string | undefined
  ) {
  }

  /** Reference to the file input element / Ссылка на элемент выбора файла */
  readonly element = shallowRef<HTMLInputElement | undefined>(undefined)

  /**
   * Returns binding properties for the file input element.
   *
   * Возвращает свойства привязки для элемента ввода файлов.
   * @returns object with input binding attributes / объект с атрибутами привязки инпута
   */
  get binds(): ConstrBind {
    const inputAttrs = this.props.inputAttrs
      ? getObjectNoUndefined(this.props.inputAttrs)
      : {}
    const describedBy = this.getDescribedBy(inputAttrs['aria-describedby'])

    return mergeProps(
      {
        accept: this.props.accept,
        multiple: this.props.multiple
      },
      inputAttrs,
      {
        'ref': this.element,
        'key': 'input',
        'aria-describedby': describedBy,
        'disabled': Boolean(
          this.props.disabled
          || this.props.readonly
          || inputAttrs.disabled
        ) || undefined,
        'type': 'file'
      },
      this.events().binds,
      {
        onFocus: this.onFocus,
        onBlur: this.onBlur,
        onClick: this.onClick,
        onChange: this.onChange,
        onDrop: this.onDrop
      }
    )
  }

  /**
   * Synchronizes the native file input element with the provided FileList or clears it when undefined.
   *
   * Синхронизирует нативный элемент ввода файлов с переданным FileList или очищает его при undefined.
   * @param files file list to assign / список файлов для установки
   */
  setFiles(files?: FileList): void {
    if (!this.element.value) {
      return
    }

    const rawFiles = files ? toRaw(files) : undefined

    if (!rawFiles || rawFiles.length === 0) {
      this.clear()
      return
    }

    try {
      setElementValue(this.element.value, rawFiles)
    } catch {
      // Ignore WebIDL TypeError when synthetic test FileList objects lack native browser brand slots
    }
  }

  /**
   * Clears the file input element.
   *
   * Очищает элемент ввода файла.
   */
  readonly clear = (): void => {
    if (this.element.value) {
      this.element.value.value = ''

      try {
        this.element.value.files = null
      } catch {
        // Ignore WebIDL TypeError in strict DOM runtimes where files rejects null
      }
    }
  }

  /**
   * Triggers click on the file input element to open the file selection dialog.
   *
   * Вызывает клик по элементу выбора файла для открытия диалога выбора.
   */
  readonly open = (): void => {
    if (
      !this.props.disabled
      && !this.props.readonly
    ) {
      this.element.value?.click()
    }
  }

  /**
   * Checks whether a single file matches at least one HTML5 `accept` token (extension, wildcard MIME, or exact MIME).
   *
   * Проверяет, соответствует ли файл хотя бы одному HTML5-токену `accept` (расширение, групповой MIME или точный MIME).
   * @param file file to validate / проверяемый файл
   * @param acceptTokens normalized accept tokens / нормализованные токены accept
   * @returns true if file matches accept criteria / true, если файл соответствует критериям accept
   */
  protected isAcceptedFile(
    file: File,
    acceptTokens: readonly string[]
  ): boolean {
    const fileName = (file.name ?? '').toLowerCase()
    const fileMime = (file.type ?? '').toLowerCase().split(';')[0]?.trim() ?? ''
    const length = acceptTokens.length

    for (let index = 0; index < length; index++) {
      const token = acceptTokens[index]

      if (!token) {
        continue
      }

      if (token === '*/*') {
        return true
      }

      if (token.startsWith('.')) {
        if (fileName.endsWith(token)) {
          return true
        }
      } else if (token.endsWith('/*')) {
        const baseMime = token.slice(0, -1)

        if (fileMime.startsWith(baseMime)) {
          return true
        }
      } else if (fileMime === token) {
        return true
      }
    }

    return false
  }

  /**
   * Parses the `accept` property into normalized lowercase tokens.
   *
   * Разбирает свойство `accept` на нормализованные токены в нижнем регистре.
   * @returns array of normalized accept tokens / массив нормализованных токенов accept
   */
  protected getAcceptTokens(): string[] {
    if (!isFilled(this.props.accept)) {
      return []
    }

    return this.props.accept
      .split(',')
      .map(token => token.trim().toLowerCase())
      .filter(Boolean)
  }

  /**
   * Combines external `aria-describedby` tokens with the internal description element ID without duplicates.
   *
   * Объединяет внешние токены `aria-describedby` с внутренним ID элемента описания без дубликатов.
   * @param externalValue external `aria-describedby` attribute value / внешнее значение атрибута `aria-describedby`
   * @returns combined space-separated IDs or undefined / объединённые ID через пробел или undefined
   */
  protected getDescribedBy(externalValue: unknown): string | undefined {
    const ids = new Set<string>()

    if (typeof externalValue === 'string') {
      externalValue
        .split(/\s+/)
        .filter(Boolean)
        .forEach(id => ids.add(id))
    }

    const internalId = this.descriptionId?.()?.trim()

    if (internalId) {
      ids.add(internalId)
    }

    return ids.size > 0
      ? Array.from(ids).join(' ')
      : undefined
  }

  /**
   * Filters and normalizes a FileList according to the `accept` and `multiple` properties.
   *
   * Фильтрует и нормализует FileList в соответствии со свойствами `accept` и `multiple`.
   * @param files source file list / исходный список файлов
   * @returns filtered FileList or undefined when no files match / отфильтрованный FileList или undefined, если подходящих файлов нет
   */
  protected filterFiles(files?: FileList | null): FileList | undefined {
    if (!files || files.length === 0) {
      return undefined
    }

    const multiple = Boolean(this.props.multiple)
    const acceptTokens = this.getAcceptTokens()

    if (
      acceptTokens.length === 0
      && (multiple || files.length <= 1)
    ) {
      return files
    }

    if (!multiple) {
      for (let index = 0; index < files.length; index++) {
        const file = files[index]

        if (file && (acceptTokens.length === 0 || this.isAcceptedFile(file, acceptTokens))) {
          return files.length === 1 ? files : createFileList(file, false)
        }
      }

      return undefined
    }

    const matchedFiles = Array.from(files).filter(file => this.isAcceptedFile(file, acceptTokens))

    if (matchedFiles.length === 0) {
      return undefined
    }

    if (matchedFiles.length === files.length) {
      return files
    }

    return createFileList(matchedFiles, true)
  }

  /**
   * File input blur event handler.
   *
   * Обработчик события потери фокуса инпута файлов.
   * @param event blur event / событие потери фокуса
   */
  protected readonly onBlur = (event: FocusEvent): void => {
    if (
      !this.props.disabled
      && !this.props.readonly
      && isFunction(this.emits)
    ) {
      this.emits('blur', event)
    }
  }

  /**
   * File input change event handler.
   *
   * Обработчик события изменения инпута файлов.
   * @param event input change event / событие изменения инпута
   */
  protected readonly onChange = (event: Event): void => {
    if (
      !this.props.disabled
      && !this.props.readonly
    ) {
      const target = event.target as HTMLInputElement | null
      const rawFiles = target?.files || undefined

      if (!rawFiles || rawFiles.length === 0) {
        this.files().set(undefined, event)
        return
      }

      const resolvedFiles = this.filterFiles(rawFiles)

      if (!resolvedFiles) {
        this.clear()
        return
      }

      if (resolvedFiles !== rawFiles) {
        this.setFiles(resolvedFiles)
      }

      this.files().set(resolvedFiles, event)
    }
  }

  /**
   * Resets native file input value prior to opening the OS file picker so re-selecting the same file fires change.
   *
   * Сбрасывает значение нативного инпута перед открытием системного диалога, чтобы повторный выбор того же файла вызывал change.
   */
  protected readonly onClick = (): void => {
    if (
      !this.props.disabled
      && !this.props.readonly
    ) {
      this.clear()
    }
  }

  /**
   * File input drop event handler extracting, filtering, and synchronizing dropped files from DataTransfer.
   *
   * Обработчик сброса файлов на инпут, извлекающий, фильтрующий и синхронизирующий сброшенные файлы из DataTransfer.
   * @param event drag drop event / событие сброса файлов
   */
  protected readonly onDrop = (event?: DragEvent): void => {
    if (
      !this.props.disabled
      && !this.props.readonly
      && event?.dataTransfer?.files
    ) {
      const resolvedFiles = this.filterFiles(event.dataTransfer.files)

      if (resolvedFiles) {
        this.setFiles(resolvedFiles)
        this.files().set(resolvedFiles, event)
      }
    }
  }

  /**
   * File input focus event handler.
   *
   * Обработчик события фокуса инпута файлов.
   * @param event focus event / событие фокуса
   */
  protected readonly onFocus = (event: FocusEvent): void => {
    if (
      !this.props.disabled
      && !this.props.readonly
      && isFunction(this.emits)
    ) {
      this.emits('focus', event)
    }
  }
}
