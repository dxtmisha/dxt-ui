import { ref, type Ref, watch } from 'vue'
import { DesignLifecycleDelayAbstract, toNumber } from '@dxtmisha/functional'

import { defaultsSkeleton, type SkeletonProps } from './props'

/**
 * Class for managing delayed visibility state transitions of Skeleton.
 * Extends `DesignLifecycleDelayAbstract` for automatic timeout and watcher cleanup on unmount.
 *
 * Класс для управления отложенными переходами состояния видимости Skeleton.
 * Наследует `DesignLifecycleDelayAbstract` для автоматической очистки таймеров и наблюдателей при размонтировании.
 */
export class SkeletonVisible extends DesignLifecycleDelayAbstract {
  /**
   * Checks whether this skeleton or its parent requests a loading state.
   *
   * Проверяет, активирована ли загрузка локально или родительским скелетоном.
   * @param props local loading properties / локальные свойства загрузки
   * @param parentVisible parent visibility after its delay / видимость родителя с учётом задержки
   * @returns whether loading is active / активна ли загрузка
   */
  static is(props: Readonly<SkeletonProps>, parentVisible?: boolean): boolean {
    return Boolean(parentVisible || props.active)
  }

  /** Reactive state for visible status / Реактивное состояние статуса видимости */
  readonly visible: Ref<boolean>

  /**
   * Constructor for initializing SkeletonVisible.
   *
   * Конструктор для инициализации SkeletonVisible.
   * @param props input properties / входные свойства
   * @param isActive callback checking whether loading mode is active / колбэк проверки активности режима загрузки
   */
  constructor(
    protected readonly props: Readonly<SkeletonProps>,
    protected readonly isActive: () => boolean
  ) {
    super()

    this.visible = ref<boolean>(
      this.isActive()
      && toNumber(this.props.delay ?? defaultsSkeleton.delay) <= 0
    )
  }

  /**
   * Hook executed when component mounts.
   *
   * Хук, выполняемый при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.switch()
    this.registerWatch(watch(this.isActive, this.switch))
  }

  /**
   * Updates the visible status with a delay or immediately.
   *
   * Обновляет статус видимости с задержкой или немедленно.
   * @param visible new visibility state / новое состояние видимости
   * @param delay delay before state update / задержка перед обновлением состояния
   */
  protected setVisible(visible: boolean, delay?: number | string): void {
    const delayNumber = toNumber(delay ?? 0)

    if (delayNumber > 0) {
      this.startTimeout(() => {
        this.visible.value = visible
      }, delayNumber)
    } else {
      this.visible.value = visible
    }
  }

  /**
   * Triggers when the active status changes to update the visible state of the element.
   *
   * Срабатывает при изменении статуса активности для обновления видимого состояния элемента.
   */
  protected readonly switch = (): void => {
    this.stopTimeout()

    if (this.isActive()) {
      if (!this.visible.value) {
        this.toVisible()
      }
    } else if (this.visible.value) {
      this.toHide()
    }
  }

  /**
   * Resets the visible status or starts a timer for delayed hiding.
   *
   * Сбрасывает статус видимости или запускает таймер для отложенного скрытия.
   */
  protected toHide(): void {
    this.setVisible(false, this.props.delayHide ?? defaultsSkeleton.delayHide)
  }

  /**
   * Enables the visible status or starts a timer for delayed display.
   *
   * Включает статус видимости или запускает таймер для отложенного показа.
   */
  protected toVisible(): void {
    this.setVisible(true, this.props.delay ?? defaultsSkeleton.delay)
  }
}
