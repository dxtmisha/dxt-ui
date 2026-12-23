import { ref, watch } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import type { TabIndexInclude } from '../../classes/TabIndexInclude'
import type { MotionTransformElement } from './MotionTransformElement'
import type { MotionTransformSize } from './MotionTransformSize'
import type { MotionTransformProps } from './props'

/** Fallback delay before resetting transition state in ms / Резервная задержка перед сбросом состояния перехода в мс */
const TRANSITION_RESET_DELAY_MS = 480

/**
 * State management class.
 *
 * Класс управления состоянием.
 */
export class MotionTransformState extends DesignLifecycleDelayAbstract {
  /** Pending target open state during animated transition / Ожидаемое целевое состояние открытия во время анимированного перехода */
  protected targetOpen?: boolean
  /** Focus awaits the end of a change made without animation / Фокус ожидает завершения изменения без анимации */
  protected focusPending = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element class object getter for managing an element / геттер объекта класса для управления элементом
   * @param size class object getter for managing sizes / геттер объекта класса для управления размерами
   * @param tabIndex class object getter for managing tab indices / геттер объекта класса для управления табуляцией
   */
  constructor(
    protected readonly props: Readonly<MotionTransformProps>,
    protected readonly element: () => MotionTransformElement,
    protected readonly size: () => MotionTransformSize,
    protected readonly tabIndex: () => TabIndexInclude
  ) {
    super()
  }

  /** Open state flag / Флаг состояния открытия */
  readonly open = ref<boolean>(false)
  /** Temporary show state for animation / Временный флаг показа для анимации */
  readonly show = ref<boolean>(false)
  /** Teleportation state flag / Флаг состояния телепортации */
  readonly teleport = ref<boolean>(false)

  /**
   * Setup lifecycle listeners and watchers on mount.
   *
   * Настройка слушателей жизненного цикла и наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch([() => this.element().getElement(), this.show], this.makeShow),
      watch([() => this.element().getElement(), this.open], this.makeOpen),
      watch([() => this.element().getElement(), this.teleport], this.makeTeleport),
      watch(() => this.getOpenProp(), open => this.set(open))
    )

    this.makeShow()
    this.makeOpen()
    this.makeTeleport()

    if (this.getOpenProp()) {
      this.startAnimationFrame(() => {
        this.open.value = this.getOpenProp()
        this.calculations()

        // A window that is open from the start also takes the focus
        if (this.teleport.value) {
          this.focusPending = true
          this.startTimeout(() => this.reset(), TRANSITION_RESET_DELAY_MS)
        }
      })
    }
  }

  /**
   * Cleanup lifecycle listeners on unmount.
   *
   * Очистка слушателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
    this.targetOpen = undefined
  }

  /**
   * Checks if the element is open.
   *
   * Проверяет, открыт ли элемент.
   * @returns open status / статус открытия
   */
  isOpen(): boolean {
    return this.open.value
  }

  /**
   * Checks if the element should be shown.
   *
   * Проверяет, следует ли показывать элемент.
   * @returns visibility status / статус видимости
   */
  isShow(): boolean {
    return this.open.value || this.show.value
  }

  /**
   * Checks if teleportation should be disabled.
   *
   * Проверяет, нужно ли отключить телепортацию.
   * @returns true if teleport is close / true, если телепортация закрыта
   */
  isTeleportClose(): boolean {
    return this.teleport.value && !this.open.value
  }

  /**
   * Changes in the state of the open window.
   *
   * Изменения состояния открытого окна.
   * @param open opening status / статус открытия
   * @param animation opening with animation / открытие с анимацией
   */
  set(
    open: boolean,
    animation = true
  ): void {
    const currentOpen = this.targetOpen ?? this.open.value

    if (currentOpen !== open) {
      this.stopTimeout()
      this.stopAnimationFrame()
      this.targetOpen = open

      if (open) {
        this.tabIndex().updateOldElement()
      }

      if (
        animation
        && this.element().isAnimation()
      ) {
        const element = this.element().getElement()

        if (element) {
          element.dataset.show = 'show'
        }

        this.show.value = true
        this.calculations()
        this.make()

        this.startAnimationFrame(() => {
          this.targetOpen = undefined
          this.open.value = open
        })
      } else {
        this.targetOpen = undefined
        this.open.value = open
        this.focusPending = true
        this.calculations()
      }

      this.startTimeout(() => this.reset(), TRANSITION_RESET_DELAY_MS)
    }
  }

  /**
   * Resets the data to the initial state.
   *
   * Сбрасывает данные в первичное состояние.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.stopTimeout()

    if (this.show.value) {
      this.show.value = false

      if (this.isTeleportClose()) {
        this.teleport.value = false
      }

      this.make()
      this.tabIndex().toggle(this.open.value)
      this.size().reset()
    } else if (this.focusPending) {
      this.tabIndex().toggle(this.open.value)
    }

    this.focusPending = false

    if (
      !this.open.value
      && this.props.clickOpen
    ) {
      this.startAnimationFrame(() => {
        if (
          !document.activeElement
          || document.activeElement === document.body
          || !document.activeElement.isConnected
        ) {
          this.element().elementHead?.focus()
        }
      })
    }

    return this
  }

  /**
   * Status switching.
   *
   * Переключение статуса.
   */
  toggle(): void {
    this.set(!this.open.value)
  }

  /**
   * Resolves the incoming open state across open and modelOpen props.
   *
   * Разрешает входное состояние открытия с учётом свойств open и modelOpen.
   * @returns resolved open state / разрешённое состояние открытия
   */
  protected getOpenProp(): boolean {
    return Boolean(this.props.open || this.props.modelOpen)
  }

  /**
   * Calculations before animation.
   *
   * Вычисления перед анимацией.
   */
  protected calculations(): void {
    this.size().update()
    this.toTeleport()
  }

  /**
   * Updates the list of styles.
   *
   * Обновляет список стилей.
   */
  protected make(): void {
    this.makeShow()
    this.makeMain()
    this.makeContext()
  }

  /**
   * Updates the list of styles for the context element.
   *
   * Обновляет список стилей для элемента контекста.
   */
  protected makeContext(): void {
    const context = this.element().getElementContext()

    if (context) {
      const style = this.element().style
      const size = this.size()

      if (
        this.element().isWindow()
        && this.isShow()
      ) {
        context.style.setProperty(style.contextWidth, size.contextWidth)
        context.style.setProperty(style.contextHeight, size.contextHeight)
      } else {
        context.style.removeProperty(style.contextWidth)
        context.style.removeProperty(style.contextHeight)
      }
    }
  }

  /**
   * Updates the list of styles for the main element.
   *
   * Обновляет список стилей для главного элемента.
   */
  protected makeMain(): void {
    const element = this.element().getElement()

    if (element) {
      const style = this.element().style
      const size = this.size()

      if (this.show.value) {
        element.style.setProperty(style.top, size.top)
        element.style.setProperty(style.left, size.left)
        element.style.setProperty(style.height, size.height)
        element.style.setProperty(style.scale, size.scale)
        element.style.setProperty(style.headWidth, size.headWidth)
        element.style.setProperty(style.headHeight, size.headHeight)
        element.style.setProperty(style.headScale, size.headScale)
        element.style.setProperty(style.bodyHeight, size.bodyHeight)
      } else {
        element.style.removeProperty(style.top)
        element.style.removeProperty(style.left)
        element.style.removeProperty(style.height)
        element.style.removeProperty(style.scale)
        element.style.removeProperty(style.headWidth)
        element.style.removeProperty(style.headHeight)
        element.style.removeProperty(style.headScale)
        element.style.removeProperty(style.bodyHeight)
      }
    }
  }

  /**
   * Update of the opening class.
   *
   * Обновление класса открытия.
   */
  protected readonly makeOpen = (): void => {
    const element = this.element().getElement()

    if (element) {
      element.dataset.open = this.open.value ? 'open' : 'none'
    }
  }

  /**
   * Update of the display class.
   *
   * Обновление класса показа.
   */
  protected readonly makeShow = (): void => {
    const element = this.element().getElement()

    if (element) {
      element.dataset.show = this.show.value ? 'show' : 'none'
    }
  }

  /**
   * Update of the teleport class.
   *
   * Обновление класса телепорта.
   */
  protected readonly makeTeleport = (): void => {
    const element = this.element().getElement()

    if (element) {
      element.dataset.teleport = this.teleport.value ? 'teleport' : 'none'
    }
  }

  /**
   * Animation control.
   *
   * Управление анимацией.
   */
  protected toTeleport(): void {
    if (this.element().isWindow()) {
      this.teleport.value = this.isShow()
    }
  }
}
