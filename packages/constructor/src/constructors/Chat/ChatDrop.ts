import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  EventItem,
  isDomRuntime
} from '@dxtmisha/functional'

import type { ChatProps } from './props'
import type { ChatEmits } from './types'

/**
 * Full-chat drag-and-drop file overlay controller.
 *
 * Контроллер полноэкранного оверлея перетаскивания файлов поверх чата.
 */
export class ChatDrop extends DesignLifecycleAbstract {
  /** Whether files are currently dragged over the chat / Перетаскиваются ли файлы над чатом */
  readonly dragging = ref<boolean>(false)

  /** Nested drag enter/leave counter / Счётчик вложенных событий dragenter/dragleave */
  protected dragDepth: number = 0

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatProps>,
    protected readonly emits?: ConstrEmit<ChatEmits>
  ) {
    super()
  }

  /**
   * Checks whether file dropping over the chat is enabled.
   *
   * Проверяет, включён ли сброс файлов поверх чата.
   * @returns true if droppable / true, если перетаскивание включено
   */
  isEnabled(): boolean {
    return this.props.droppable !== false
  }

  /**
   * Resets active drag overlay state and nesting counter.
   *
   * Сбрасывает активное состояние оверлея перетаскивания и счётчик вложенности.
   */
  readonly resetDrag = (): void => {
    this.dragDepth = 0
    this.dragging.value = false
  }

  /**
   * Handles dragenter on the chat root container.
   *
   * Обрабатывает dragenter на корневом контейнере чата.
   * @param event drag event / событие перетаскивания
   */
  readonly onDragEnter = (event: DragEvent): void => {
    if (!this.isEnabled()) {
      return
    }

    event.preventDefault()
    this.dragDepth++
    this.dragging.value = true
  }

  /**
   * Handles dragleave and hides overlay when drag leaves the container.
   *
   * Обрабатывает dragleave и скрывает оверлей при уходе перетаскивания.
   * @param event drag event / событие перетаскивания
   */
  readonly onDragLeave = (event: DragEvent): void => {
    if (!this.isEnabled()) {
      return
    }

    event.preventDefault()
    this.dragDepth = Math.max(0, this.dragDepth - 1)

    if (this.dragDepth === 0) {
      this.dragging.value = false
    }
  }

  /**
   * Handles dragover to allow file dropping.
   *
   * Обрабатывает dragover для разрешения сброса файлов.
   * @param event drag event / событие перетаскивания
   */
  readonly onDragOver = (event: DragEvent): void => {
    if (!this.isEnabled()) {
      return
    }

    event.preventDefault()
  }

  /**
   * Handles dropping files anywhere on the chat container while avoiding duplicate emits
   * when an inner drop target (such as ChatComposer) has already handled the drop.
   *
   * Обрабатывает сброс файлов в любую точку контейнера чата, избегая дублирования событий,
   * если внутренний контейнер (например, ChatComposer) уже обработал сброс.
   * @param event drop event / событие сброса
   */
  readonly onDrop = (event: DragEvent): void => {
    if (!this.isEnabled()) {
      return
    }

    const alreadyHandled = event.defaultPrevented

    event.preventDefault()
    this.resetDrag()

    if (alreadyHandled) {
      return
    }

    const files = event.dataTransfer?.files

    if (files && files.length > 0) {
      this.emits?.('attach', Array.from(files))
    }
  }

  /**
   * Registers window blur and dragend guards to prevent stuck drop overlays.
   *
   * Регистрирует обработчики window blur и dragend для предотвращения зависания оверлея сброса.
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
}
