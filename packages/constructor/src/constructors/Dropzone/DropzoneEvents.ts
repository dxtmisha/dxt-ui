// ai-none

import { ref } from 'vue'
import type { ConstrBind } from '@dxtmisha/functional'

import type { DropzoneProps } from './props'

/**
 * Class managing dropzone drag-and-drop events and hover state.
 *
 * Класс, управляющий событиями перетаскивания и состоянием наведения Dropzone.
 */
export class DropzoneEvents {
  /**
   * Constructor for DropzoneEvents.
   *
   * Конструктор для DropzoneEvents.
   * @param props input properties / входные свойства
   */
  constructor(
    protected readonly props: Readonly<DropzoneProps>
  ) {
  }

  /** State indicating if files are currently dragged over / Состояние наведения перетаскиваемых файлов */
  readonly enter = ref<boolean>(false)

  /**
   * Returns binding drag-and-drop event handlers for the input element.
   *
   * Возвращает обработчики событий привязки перетаскивания для элемента input.
   * @returns object with event handlers / объект с обработчиками событий
   */
  get binds(): ConstrBind {
    return {
      onDragenter: this.onDragenter,
      onDragover: this.onDragover,
      onDragleave: this.onDragleave,
      onDrop: this.onDrop
    }
  }

  /**
   * Dragenter event handler.
   *
   * Обработчик события dragenter.
   */
  protected readonly onDragenter = (): void => {
    if (!this.props.disabled && !this.props.readonly) {
      this.enter.value = true
    }
  }

  /**
   * Dragleave event handler.
   *
   * Обработчик события dragleave.
   */
  protected readonly onDragleave = (): void => {
    this.enter.value = false
  }

  /**
   * Dragover event handler allowing file drop when the dropzone is interactive.
   *
   * Обработчик события dragover, разрешающий сброс файлов для активной области загрузки.
   * @param event dragover event / событие перетаскивания
   */
  protected readonly onDragover = (event?: DragEvent): void => {
    if (!this.props.disabled && !this.props.readonly) {
      event?.preventDefault()
      this.enter.value = true
    }
  }

  /**
   * Drop event handler preventing default browser file navigation and resetting hover state.
   *
   * Обработчик события drop, предотвращающий навигацию браузера к файлу и сбрасывающий состояние наведения.
   * @param event drop event / событие сброса
   */
  protected readonly onDrop = (event?: DragEvent): void => {
    if (!this.props.disabled && !this.props.readonly) {
      event?.preventDefault()
    }

    this.enter.value = false
  }
}
