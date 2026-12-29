import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract,
  isFilled,
  writeClipboardData
} from '@dxtmisha/functional'

import type { ChatMessageProps } from './props'
import type { ChatMessageEmits } from './types'

/**
 * Clipboard copy controller for ChatMessage using writeClipboardData with unmount-safe state reset.
 *
 * Контроллер копирования текста ChatMessage на базе writeClipboardData с безопасным сбросом состояния.
 */
export class ChatMessageCopy extends DesignLifecycleDelayAbstract {
  /** Recently copied text snapshot / Снимок недавно скопированного текста */
  readonly copied = ref<string | undefined>(undefined)

  /** Flag preventing post-unmount state mutations / Флаг защиты от обновлений после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatMessageProps>,
    protected readonly emits?: ConstrEmit<ChatMessageEmits>
  ) {
    super()
  }

  /**
   * Checks whether copied confirmation is active for the current content.
   *
   * Проверяет, активно ли состояние подтверждения копирования для текущего текста.
   * @returns true if current content was just copied / true, если текущий текст только что скопирован
   */
  isCopied(): boolean {
    const content = this.props.content

    return this.copied.value !== undefined && isFilled(content) && this.copied.value === content
  }

  /**
   * Copies message text to clipboard and schedules reset of copied status.
   *
   * Копирует текст сообщения в буфер обмена и планирует сброс состояния подтверждения.
   */
  readonly copy = async (): Promise<void> => {
    const content = this.props.content ?? ''

    if (this.unmounted || !isFilled(content)) {
      return
    }

    if (await writeClipboardData(content) && !this.unmounted) {
      this.copied.value = content
      this.emits?.('copy', content, this.props.id)

      this.stopTimeout('copy')
      const delay = this.props.delayHide ?? 2_048

      if (Number.isFinite(delay) && delay > 0) {
        this.startTimeout(
          () => {
            if (!this.unmounted) {
              this.copied.value = undefined
            }
          },
          delay,
          'copy'
        )
      }
    }
  }

  /**
   * Resets unmounted guard on mount.
   *
   * Сбрасывает флаг размонтирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
  }

  /**
   * Marks unmounted to prevent stale async updates.
   *
   * Помечает экземпляр размонтированным для предотвращения устаревших обновлений.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
  }
}
