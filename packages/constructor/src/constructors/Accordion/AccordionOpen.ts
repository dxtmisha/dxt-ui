import { ref, watch, type Ref } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { AccordionProps } from './props'

/**
 * Class managing the open state and prop synchronization of the Accordion component.
 *
 * Класс управления состоянием открытия и синхронизацией свойств компонента Accordion.
 */
export class AccordionOpen extends DesignLifecycleAbstract {
  /** Open state reference / Ссылка на состояние открытия */
  readonly open: Ref<boolean>

  /**
   * Constructor for initializing AccordionOpen state management.
   *
   * Конструктор для инициализации управления состоянием AccordionOpen.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<AccordionProps>
  ) {
    super()
    this.open = ref<boolean>(Boolean(this.getProp()))
  }

  /**
   * Setup lifecycle watchers on mount.
   *
   * Настройка наблюдателей жизненного цикла при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(() => this.getProp(), this.update)
    )
    this.update()
  }

  /**
   * Cleanup lifecycle watchers on unmount.
   *
   * Очистка наблюдателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
  }

  /**
   * Resolves the incoming open state across open and modelOpen props.
   *
   * Разрешает входное состояние открытия с учётом свойств open и modelOpen.
   * @returns resolved open flag or undefined / разрешённый флаг открытия или undefined
   */
  getProp(): boolean | undefined {
    if (
      this.props.open === undefined
      && this.props.modelOpen === undefined
    ) {
      return undefined
    }

    return Boolean(this.props.open || this.props.modelOpen)
  }

  /**
   * Synchronizes the internal open state from a candidate boolean value.
   *
   * Синхронизирует внутреннее состояние открытия из переданного булева значения.
   * @param open candidate open flag / новое значение флага открытия
   */
  sync(open?: unknown): void {
    if (typeof open === 'boolean') {
      this.open.value = open
    }
  }

  /**
   * Updates the open state based on incoming props.
   *
   * Обновляет состояние открытия на основе входных свойств.
   */
  readonly update = (): void => {
    this.open.value = Boolean(this.getProp())
  }
}
