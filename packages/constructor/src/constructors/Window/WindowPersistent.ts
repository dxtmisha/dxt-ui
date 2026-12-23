// ai-none

import { ref, watch } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import type { WindowClassesData } from './WindowClassesData'
import type { WindowElement } from './WindowElement'

import type { WindowProps } from './props'

/** Maximum wait for the animation end in milliseconds / Максимальное ожидание окончания анимации в миллисекундах */
const DELAY_ANIMATION_FALLBACK = 1000

/**
 * Class for managing the animation output before closing the window.
 *
 * Класс управления выводом анимации перед закрытием окна.
 */
export class WindowPersistent extends DesignLifecycleDelayAbstract {
  /** Element currently subscribed to animationend / Элемент, подписанный на событие animationend */
  protected elementListening?: HTMLDivElement

  /**
   * Checks whether persistent functionality is active.
   *
   * Проверяет, активна ли функциональность постоянного окна.
   * @param props component properties / свойства компонента
   * @returns true if persistent is enabled / true, если постоянный режим включён
   */
  static is(props?: Readonly<WindowProps>): boolean {
    return Boolean(props?.persistent)
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param classes function returning class manager / функция, возвращающая менеджер классов
   * @param element function returning element manager / функция, возвращающая менеджер элементов
   */
  constructor(
    protected readonly props: Readonly<WindowProps>,
    protected readonly classes: () => WindowClassesData,
    protected readonly element: () => WindowElement
  ) {
    super()
  }

  /** Reactive persistent animation flag / Реактивный флаг анимации постоянного окна */
  readonly item = ref<boolean>(false)

  /**
   * Setup lifecycle listeners and watchers on mount.
   *
   * Настройка слушателей жизненного цикла и наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(this.item, (value) => {
        const element = this.element().getMain()

        if (element) {
          if (value) {
            this.removeEvent()

            element.classList.add(this.classes().list.persistent)
            element.addEventListener('animationend', this.onTransitionend)
            this.elementListening = element
            this.startTimeout(this.onTransitionend, DELAY_ANIMATION_FALLBACK)
          } else {
            this.removeEvent()
            element.classList.remove(this.classes().list.persistent)
          }
        }
      })
    )
  }

  /**
   * Cleanup lifecycle listeners on unmount.
   *
   * Очистка слушателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.removeEvent()
  }

  /**
   * Request to enable animation.
   *
   * Запрос на включение анимации.
   * @returns true if animation was enabled / true, если анимация была включена
   */
  on(): boolean {
    if (this.props.persistent) {
      this.item.value = true
      return true
    }

    return false
  }

  /**
   * Request to disable animation.
   *
   * Запрос на выключение анимации.
   * @returns this instance / текущий экземпляр
   */
  disabled(): this {
    if (this.item.value) {
      this.item.value = false
    }

    return this
  }

  /**
   * Event of the animation end of the closing prohibition.
   *
   * Событие окончания анимации запрета на закрытие.
   */
  protected readonly onTransitionend = (): void => {
    this.removeEvent()
    this.disabled()
  }

  /**
   * Removes the event of the end of the animation.
   *
   * Удаляет событие окончания анимации.
   */
  protected removeEvent(): void {
    this.stopTimeout()
    this.elementListening?.removeEventListener('animationend', this.onTransitionend)
    this.elementListening = undefined
  }
}
