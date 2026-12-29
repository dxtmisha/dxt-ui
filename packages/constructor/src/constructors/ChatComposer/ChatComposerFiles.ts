import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  EventItem,
  isDomRuntime
} from '@dxtmisha/functional'

import type { ChatAttachmentItem } from './basicTypes'
import type { ChatComposerProps } from './props'
import type { ChatComposerEmits } from './types'

/**
 * File attachment controller for ChatComposer covering native file picker,
 * drag-and-drop onto the composer, clipboard paste, and file count/size validation.
 *
 * Контроллер прикрепления файлов для ChatComposer: выбор файла,
 * перетаскивание на композер, вставка из буфера обмена и проверка количества/размера.
 */
export class ChatComposerFiles extends DesignLifecycleAbstract {
  /** Whether a file drag gesture is currently hovering the composer / Наведён ли перетаскиваемый файл на композер */
  readonly dragging = ref<boolean>(false)

  /** Reference to hidden file input element / Ссылка на скрытый элемент input[type=file] */
  readonly fileInputElement = ref<HTMLInputElement | undefined>(undefined)

  /** Counter for nested dragenter/dragleave events / Счётчик вложенных событий dragenter/dragleave */
  protected dragDepth: number = 0

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatComposerProps>,
    protected readonly emits?: ConstrEmit<ChatComposerEmits>
  ) {
    super()
  }

  /**
   * Checks whether attaching files is currently enabled.
   *
   * Проверяет, доступно ли прикрепление файлов в данный момент.
   * @returns true if attachable and interactive / true, если прикрепление включено и компонент активен
   */
  isAttachable(): boolean {
    return Boolean(this.props.attachable !== false) && !this.props.disabled && !this.props.readonly
  }

  /**
   * Resets active drag hover state and nesting depth.
   *
   * Сбрасывает активное состояние перетаскивания и счётчик вложенности.
   */
  readonly resetDrag = (): void => {
    this.dragDepth = 0
    this.dragging.value = false
  }

  /**
   * Handles dragenter on the composer container.
   *
   * Обрабатывает dragenter на контейнере композера.
   * @param event drag event / событие перетаскивания
   */
  readonly onDragEnter = (event: DragEvent): void => {
    if (!this.isAttachable()) {
      return
    }

    event.preventDefault()
    this.dragDepth++
    this.dragging.value = true
  }

  /**
   * Handles dragleave and clears dragging highlight when pointer exits root.
   *
   * Обрабатывает dragleave и сбрасывает подсветку при выходе за пределы корневого элемента.
   * @param event drag event / событие перетаскивания
   */
  readonly onDragLeave = (event: DragEvent): void => {
    if (!this.isAttachable()) {
      return
    }

    event.preventDefault()
    this.dragDepth = Math.max(0, this.dragDepth - 1)

    if (this.dragDepth === 0) {
      this.dragging.value = false
    }
  }

  /**
   * Handles dragover to permit dropping files.
   *
   * Обрабатывает dragover для разрешения сброса файлов.
   * @param event drag event / событие перетаскивания
   */
  readonly onDragOver = (event: DragEvent): void => {
    if (!this.isAttachable()) {
      return
    }

    event.preventDefault()
  }

  /**
   * Handles dropping files onto the composer container.
   *
   * Обрабатывает сброс файлов на контейнер композера.
   * @param event drop event / событие сброса
   */
  readonly onDrop = (event: DragEvent): void => {
    if (!this.isAttachable()) {
      return
    }

    event.preventDefault()
    this.resetDrag()

    const droppedFiles = event.dataTransfer?.files

    if (droppedFiles && droppedFiles.length > 0) {
      this.processFiles(Array.from(droppedFiles))
    }
  }

  /**
   * Handles native file input change event and resets input so the same file can be re-selected.
   *
   * Обрабатывает событие change скрытого file input и сбрасывает его для повторного выбора того же файла.
   * @param event change event / событие изменения
   */
  readonly onFileChange = (event: Event): void => {
    const input = event.target as HTMLInputElement | null
    const fileList = input?.files

    if (fileList && fileList.length > 0) {
      this.processFiles(Array.from(fileList))
    }

    if (input) {
      input.value = ''
    }
  }

  /**
   * Registers window blur and dragend guards to prevent stuck drag highlights.
   *
   * Регистрирует обработчики window blur и dragend для предотвращения зависания подсветки перетаскивания.
   */
  override readonly onMounted = (): void => {
    if (!isDomRuntime()) {
      return
    }

    this.registerEventItem(
      'windowBlur',
      () => new EventItem(window, 'blur', this.resetDrag),
      true
    )
    this.registerEventItem(
      'windowDragEnd',
      () => new EventItem(window, 'dragend', this.resetDrag),
      true
    )
  }

  /**
   * Handles pasting files or screenshots from clipboard inside the textarea.
   *
   * Обрабатывает вставку файлов или скриншотов из буфера обмена внутри поля ввода.
   * @param event clipboard paste event / событие вставки из буфера
   */
  readonly onPaste = (event: ClipboardEvent): void => {
    if (!this.isAttachable()) {
      return
    }

    const clipboardData = event.clipboardData

    if (!clipboardData) {
      return
    }

    const pastedFiles: File[] = []

    if (clipboardData.files && clipboardData.files.length > 0) {
      pastedFiles.push(...Array.from(clipboardData.files))
    } else if (clipboardData.items) {
      for (const item of Array.from(clipboardData.items)) {
        if (item.kind === 'file') {
          const file = item.getAsFile()

          if (file) {
            pastedFiles.push(file)
          }
        }
      }
    }

    if (pastedFiles.length > 0) {
      event.preventDefault()
      this.processFiles(pastedFiles)
    }
  }

  /**
   * Emits removal event for a specific attachment item.
   *
   * Отправляет событие удаления конкретного вложения.
   * @param item attachment item / объект вложения
   * @param index attachment index / индекс вложения
   */
  readonly onRemove = (item: ChatAttachmentItem, index: number): void => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.emits?.('removeAttachment', item, index)
  }

  /**
   * Emits retry event for a failed attachment item.
   *
   * Отправляет событие повтора загрузки вложения с ошибкой.
   * @param item attachment item / объект вложения
   * @param index attachment index / индекс вложения
   */
  readonly onRetry = (item: ChatAttachmentItem, index: number): void => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.emits?.('retryAttachment', item, index)
  }

  /**
   * Opens the native hidden file picker dialog.
   *
   * Открывает нативный скрытый диалог выбора файлов.
   */
  readonly openPicker = (): void => {
    if (!this.isAttachable()) {
      return
    }

    this.fileInputElement.value?.click()
  }

  /**
   * Validates file size and maximum attachment count before emitting attach / attachReject.
   *
   * Проверяет размер файлов и ограничение по количеству перед отправкой attach / attachReject.
   * @param incomingFiles raw files list / список входных файлов
   */
  processFiles(incomingFiles: readonly File[]): void {
    if (!this.isAttachable() || incomingFiles.length === 0) {
      return
    }

    const maxFileSize = this.props.maxFileSize
    const maxFiles = this.props.maxFiles
    const existingCount = this.props.attachments?.length ?? 0

    let candidates: File[] = [...incomingFiles]
    const oversizedFiles: File[] = []

    if (typeof maxFileSize === 'number' && Number.isFinite(maxFileSize) && maxFileSize > 0) {
      const withinSize: File[] = []

      for (const file of candidates) {
        if (file.size > maxFileSize) {
          oversizedFiles.push(file)
        } else {
          withinSize.push(file)
        }
      }

      candidates = withinSize
    }

    if (oversizedFiles.length > 0) {
      this.emits?.('attachReject', oversizedFiles, 'size')
    }

    let acceptedFiles = candidates
    const overflowFiles: File[] = []

    if (typeof maxFiles === 'number' && Number.isFinite(maxFiles) && maxFiles > 0) {
      const remainingSlots = Math.max(0, Math.floor(maxFiles) - existingCount)

      if (acceptedFiles.length > remainingSlots) {
        overflowFiles.push(...acceptedFiles.slice(remainingSlots))
        acceptedFiles = acceptedFiles.slice(0, remainingSlots)
      }
    }

    if (overflowFiles.length > 0) {
      this.emits?.('attachReject', overflowFiles, 'count')
    }

    if (acceptedFiles.length > 0) {
      this.emits?.('attach', acceptedFiles)
    }
  }
}
