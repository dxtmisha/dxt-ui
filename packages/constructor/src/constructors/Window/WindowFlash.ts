// ai-none

import { isDomRuntime } from '@dxtmisha/functional'

import type { WindowClassesData } from './WindowClassesData'

import type { WindowProps } from './props'
import { WindowStatusItem } from './basicTypes'

/** Duration in milliseconds during which opening another window skips animation after switching off a control / Интервал в миллисекундах, в течение которого открытие другого окна пропускает анимацию после переключения с другого контрола */
const SWITCH_FLASH_DURATION = 250

/** Timestamp of the latest instant close triggered by clicking another window's control / Метка времени последнего мгновенного закрытия по клику на контрол другого окна */
let lastSwitchCloseTime = 0

/**
 * The class for working with the flash parameter. The flash property is
 * responsible for disabling the animation when opening the window. Also,
 * the animation is disabled when switching directly between open windows.
 *
 * Класс для работы с параметром flash. Свойство flash отвечает за отключение
 * анимации при открытии окна. А также отключается анимация при прямом
 * переключении между открытыми окнами.
 */
export class WindowFlash {
  /** Whether the clicked control belongs to another window / Принадлежит ли нажатый элемент управления другому окну */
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
   * Resets the shared switch timestamp between windows.
   *
   * Сбрасывает общую метку времени переключения между окнами.
   */
  static resetSwitch(): void {
    lastSwitchCloseTime = 0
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
   * Checks whether the latest global click targeted another window's control element.
   *
   * Проверяет, пришёлся ли последний глобальный клик на элемент управления другого окна.
   * @returns true if another window's control was clicked / true, если клик пришёлся на контрол другого окна
   */
  isControl(): boolean {
    return this.control
  }

  /**
   * Checks whether the animation needs to be disabled when closing.
   *
   * Проверяет, надо ли отключить анимацию при закрытии.
   * @returns true if closing animation should be disabled / true, если анимацию закрытия нужно отключить
   */
  isOpen(): boolean {
    if (this.control && isDomRuntime()) {
      lastSwitchCloseTime = Date.now()
      return true
    }

    return this.is()
  }

  /**
   * Checks whether the animation needs to be disabled when opening.
   *
   * Проверяет, надо ли отключить анимацию при открытии.
   * @returns true if opening animation should be disabled / true, если анимацию открытия нужно отключить
   */
  isClose(): boolean {
    return this.is()
      || (
        isDomRuntime()
        && (
          (lastSwitchCloseTime > 0 && Date.now() - lastSwitchCloseTime < SWITCH_FLASH_DURATION)
          || Boolean(document.querySelector(`.${this.classes().getClassStatus(WindowStatusItem.hide)}`))
        )
      )
  }

  /**
   * Marks whether the clicked target is another window's control element.
   *
   * Отмечает, является ли нажатый элемент контролом другого окна.
   * @param target the element that received the click / элемент, по которому произошёл клик
   * @returns this instance / текущий экземпляр
   */
  setControl(target?: HTMLElement): this {
    const control = target?.closest<HTMLElement>(`.${this.classes().list.control}`)
    const id = this.classes().getId()

    this.control = Boolean(
      control
      && !control.classList.contains(id)
      && control.dataset.window !== id
    )

    return this
  }
}
