import { ref, watch } from 'vue'
import { DesignLifecycleDelayAbstract, toNumber } from '@dxtmisha/functional'

import { defaultsProgress, type ProgressProps } from './props'

/**
 * Class for managing delayed visibility and hide animation state of Progress.
 * Extends `DesignLifecycleDelayAbstract` for automatic timeout and watcher cleanup on unmount.
 *
 * Класс для управления отложенной видимостью и состоянием анимации скрытия Progress.
 * Наследует `DesignLifecycleDelayAbstract` для автоматической очистки таймеров и наблюдателей при размонтировании.
 */
export class ProgressVisible extends DesignLifecycleDelayAbstract {
  /**
   * Constructor for initializing ProgressVisible.
   *
   * Конструктор для инициализации ProgressVisible.
   * @param props input properties / входные свойства
   * @param isValue callback checking whether determinate value is active / колбэк проверки наличия детерминированного значения
   * @param isRender callback checking whether element is ready for rendering / колбэк проверки готовности элемента к рендерингу
   */
  constructor(
    protected readonly props: Readonly<ProgressProps>,
    protected readonly isValue: () => boolean,
    protected readonly isRender: () => boolean
  ) {
    super()
  }

  /** Reactive state for hiding animation / Реактивное состояние для анимации скрытия */
  readonly hide = ref<boolean>(false)

  /** Reactive state for visibility status / Реактивное состояние для статуса видимости */
  readonly visible = ref<boolean>(false)

  /**
   * Checks whether delayed indeterminate visibility management should be active.
   *
   * Проверяет, должно ли быть активно управление отложенной видимостью для неопределённого прогресса.
   * @param props input properties / входные свойства
   * @param isValue whether determinate value mode is active / активен ли режим детерминированного значения
   * @returns true if delayed visibility management is needed / true, если требуется управление отложенной видимостью
   */
  static is(
    props?: Readonly<ProgressProps>,
    isValue: boolean = false
  ): boolean {
    return Boolean(props?.visible) && !isValue
  }

  /**
   * Monitors the animation event for hiding the element.
   *
   * Следит за событием анимации для скрытия элемента.
   * @param event DOM animation event / событие анимации DOM
   */
  readonly onAnimation = ({ animationName }: AnimationEvent): void => {
    if (animationName.includes('-hidden')) {
      this.hide.value = false
    }
  }

  /**
   * Hook executed when component mounts.
   *
   * Хук, выполняемый при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.switch()
    this.registerWatch(
      watch(
        [
          () => this.props.visible,
          () => this.props.value
        ],
        this.switch
      )
    )
  }

  /**
   * Updates dependent data when the visible property changes.
   *
   * Обновляет зависимые данные при изменении свойства visible.
   * @returns current instance / текущий экземпляр
   */
  protected update(): this {
    this.hide.value = !this.props.visible
    this.visible.value = Boolean(this.props.visible)

    return this
  }

  /**
   * Resets values to their initial state.
   *
   * Сбрасывает значения до начального положения.
   * @returns current instance / текущий экземпляр
   */
  protected reset(): this {
    this.hide.value = false
    this.visible.value = false

    return this
  }

  /**
   * Triggers when the visible or value property changes to update the output status of the element.
   *
   * Срабатывает при изменении свойства visible или value для обновления статуса вывода элемента.
   */
  protected readonly switch = (): void => {
    if (!this.isRender()) {
      return
    }

    const visible = this.props.visible

    this.stopTimeout()

    if (this.isValue()) {
      this.reset()
    } else if (this.visible.value !== Boolean(visible)) {
      const delay = visible
        ? toNumber(this.props.delay ?? defaultsProgress.delay)
        : toNumber(this.props.delayHide ?? defaultsProgress.delayHide)

      if (delay > 0) {
        this.startTimeout(() => this.update(), delay)
      } else {
        this.update()
      }
    }
  }
}
