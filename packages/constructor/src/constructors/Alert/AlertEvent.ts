// ai-none

import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract
} from '@dxtmisha/functional'

import type { AlertHide } from './AlertHide'
import type { AlertEmits } from './types'

/** Fallback delay before completing alert close if transitionend does not fire (ms) / Резервная задержка завершения закрытия оповещения, если transitionend не сработал (мс) */
const HIDE_TRANSITION_FALLBACK_DELAY_MS = 350

/**
 * Class for working with events.
 *
 * Класс для работы с событиями.
 */
export class AlertEvent extends DesignLifecycleDelayAbstract {
  /**
   * Constructor
   * @param hide lazy getter returning object for working with hidden state / ленивый геттер, возвращающий объект для работы со скрытым состоянием
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly hide: () => AlertHide,
    protected readonly emits?: ConstrEmit<AlertEmits>
  ) {
    super()
  }

  /**
   * Events on close button click.
   *
   * События при нажатии на закрытие.
   */
  readonly onClose = (): void => {
    this.hide().setHide(true)
    this.startTimeout(() => this.completeClose(), HIDE_TRANSITION_FALLBACK_DELAY_MS)
  }

  /**
   * Event of animation end when closing the alert.
   *
   * Событие окончания анимации при закрытии оповещения.
   * @param event native transition event / нативное событие перехода
   */
  readonly onTransition = (event: TransitionEvent): void => {
    if (
      event.propertyName === 'opacity'
      && event.target === event.currentTarget
    ) {
      this.completeClose()
    }
  }

  /**
   * Completes the hide lifecycle once and emits the close event.
   *
   * Однократно завершает жизненный цикл скрытия и испускает событие close.
   */
  protected completeClose(): void {
    const hide = this.hide()

    if (
      hide.isHide
      && !hide.destroy.value
    ) {
      this.stopTimeout()
      hide.setDestroy(true)
      this.emits?.('close')
    }
  }
}
