// ai-none

import { ref } from 'vue'
import { DesignLifecycleDelayAbstract, writeClipboardData } from '@dxtmisha/functional'

import type { TooltipInclude } from '../Tooltip'
import type { AnchorHref } from './AnchorHref'
import type { AnchorTo } from './AnchorTo'

import type { AnchorProps } from './props'

/** Default delay in milliseconds before hiding copied state / Задержка по умолчанию в миллисекундах перед скрытием состояния копирования */
const DEFAULT_DELAY_HIDE = 1024

/**
 * Anchor event handler.
 *
 * Обработчик событий Anchor.
 */
export class AnchorEvent extends DesignLifecycleDelayAbstract {
  /** Unmounted flag to prevent post-unmount updates / Флаг размонтирования для предотвращения обновлений после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor for initializing AnchorEvent.
   *
   * Конструктор для инициализации AnchorEvent.
   * @param props input data / входные данные
   * @param href function returning href handler / функция, возвращающая обработчик ссылки
   * @param to function returning scroll handler / функция, возвращающая обработчик прокрутки
   * @param tooltip function returning tooltip include / функция, возвращающая менеджер подсказки
   */
  constructor(
    protected readonly props: Readonly<AnchorProps>,
    protected readonly href: () => AnchorHref,
    protected readonly to: () => AnchorTo,
    protected readonly tooltip: () => TooltipInclude | undefined
  ) {
    super()
  }

  /** Reactive copied state / Реактивное состояние копирования */
  readonly copy = ref<boolean>(false)

  /**
   * Checks whether copy state is currently active.
   *
   * Проверяет, активно ли состояние копирования.
   * @returns true if copied state is active / true, если состояние копирования активно
   */
  isCopy(): boolean {
    return Boolean(this.copy.value)
  }

  /**
   * On click handler. In copy mode, the feedback appears only after a successful copy.
   *
   * Обработчик нажатия. В режиме копирования обратная связь появляется только после успешного копирования.
   * @param event click or activation event / событие клика или активации
   */
  readonly onClick = (event: Event): void => {
    event.preventDefault()

    if (this.unmounted) {
      return
    }

    if (this.props.isCopy) {
      const link = this.href().getLink()

      if (link) {
        writeClipboardData(link)
          .then((isCopied) => {
            if (isCopied && !this.unmounted) {
              this.toCopy()
            }
          })
          .catch(() => {})
      }
    } else {
      this.to().go()
    }
  }

  /**
   * On keydown handler for keyboard activation in copy mode.
   *
   * Обработчик нажатия клавиш для клавиатурной активации в режиме копирования.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      this.props.isCopy
      && !event.isComposing
      && (
        event.key === 'Enter'
        || event.key === ' '
        || event.code === 'Space'
      )
    ) {
      this.onClick(event)
    }
  }

  /**
   * Resets unmounted flag on mount.
   *
   * Сбрасывает флаг размонтирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
  }

  /**
   * Clears pending copy timeout on unmount.
   *
   * Очищает ожидающий таймер копирования при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
    this.stopTimeout()
  }

  /**
   * Trigger copy state and open feedback tooltip temporarily.
   *
   * Запустить состояние копирования и временно открыть подсказку обратной связи.
   */
  protected toCopy(): void {
    this.copy.value = true
    this.tooltip()?.open()

    this.startTimeout(() => {
      if (this.unmounted) {
        return
      }

      this.copy.value = false
      this.tooltip()?.close()
    }, this.props.delayHide ?? DEFAULT_DELAY_HIDE)
  }
}
