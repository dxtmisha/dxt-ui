// ai-none

import { isDomRuntime } from '@dxtmisha/functional'

import type { WindowClassesData } from './WindowClassesData'

import type { WindowProps } from './props'
import { WindowStatusItem } from './basicTypes'

/**
 * The class for working with the flash parameter. The flash property is
 * responsible for disabling the animation when opening the window. Also,
 * the animation is disabled when there are already open windows.
 *
 * Класс для работы с параметром flash. Свойство flash отвечает за отключение
 * анимации при открытии окна. А также отключается анимация, когда уже есть
 * открытые окна.
 */
export class WindowFlash {
  /** Whether the clicked control belongs to this window / Принадлежит ли нажатый элемент управления этому окну */
  protected control: boolean = false

  /**
   * Checks whether flash functionality is active.
   *
   * Проверяет, активна ли функциональность flash.
   * @param props component properties / свойства компонента
   * @returns true if flash is enabled / true, если flash включён
   */
  static is(props?: Readonly<WindowProps>): boolean {
    return Boolean(props?.flash)
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param classes function returning class manager / функция, возвращающая менеджер классов
   */
  constructor(
    protected readonly props: Readonly<WindowProps>,
    protected readonly classes: () => WindowClassesData
  ) {
  }

  /**
   * Is the flash property active.
   *
   * Активно ли свойство flash.
   * @returns true if flash property is active / true, если свойство flash активно
   */
  is(): boolean {
    return Boolean(this.props.flash)
  }

  /**
   * Checks whether the animation needs to be disabled.
   *
   * Проверяет, надо ли отключить анимацию.
   * @returns true if opening animation should be disabled / true, если анимацию открытия нужно отключить
   */
  isOpen(): boolean {
    return this.is() || this.control
  }

  /**
   * Checks whether the animation needs to be disabled when closing.
   *
   * Проверяет, надо ли отключить анимацию при закрытии.
   * @returns true if closing animation should be disabled / true, если анимацию закрытия нужно отключить
   */
  isClose(): boolean {
    return this.is()
      || Boolean(
        isDomRuntime()
        && document.querySelector(`.${this.classes().getClassStatus(WindowStatusItem.hide)}`)
      )
  }

  /**
   * Change the value of the control parameter.
   *
   * Изменить значение параметра control.
   * @param target the element that gets focus on click / элемент, который получает фокус при клике
   * @returns this instance / текущий экземпляр
   */
  setControl(target?: HTMLElement): this {
    this.control = target?.closest<HTMLElement>(`.${this.classes().list.control}`)?.dataset.window === this.classes().getId()
    return this
  }
}
