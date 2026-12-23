// ai-none

import {
  DesignLifecycleAbstract,
  EventItem,
  getMouseClientX,
  getMouseClientY,
  isEnter
} from '@dxtmisha/functional'
import { watch } from 'vue'

import type { TabIndexInclude } from '../../classes/TabIndexInclude'
import type { WindowClient } from './WindowClient'
import type { WindowFlash } from './WindowFlash'
import type { WindowOpen } from './WindowOpen'
import type { WindowStatus } from './WindowStatus'
import type { WindowVerification } from './WindowVerification'

import type { WindowEventClickType } from './basicTypes'
import type { WindowProps } from './props'

/**
 * A class for working with events.
 *
 * Класс для работы с событиями.
 */
export class WindowEvent extends DesignLifecycleAbstract {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param client function returning client coordinates manager / функция, возвращающая менеджер клиентских координат
   * @param flash function returning flash animation manager / функция, возвращающая менеджер быстрого открытия
   * @param open function returning open state manager / функция, возвращающая менеджер состояния открытия
   * @param status function returning status manager / функция, возвращающая менеджер статусов
   * @param tabIndex function returning tab index manager / функция, возвращающая менеджер табуляции
   * @param verification function returning verification manager / функция, возвращающая менеджер проверки
   */
  constructor(
    protected readonly props: Readonly<WindowProps>,
    protected readonly client: () => WindowClient,
    protected readonly flash: () => WindowFlash,
    protected readonly open: () => WindowOpen,
    protected readonly status: () => WindowStatus,
    protected readonly tabIndex: () => TabIndexInclude,
    protected readonly verification: () => WindowVerification
  ) {
    super()
  }

  /**
   * Setup lifecycle listeners and watchers on mount.
   *
   * Настройка слушателей жизненного цикла и наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopAll()
    this.registerEventItem(
      'global',
      () => new EventItem<HTMLBodyElement, MouseEvent>(
        'body',
        ['click', 'contextmenu'],
        this.onGlobal
      )
    )
    this.toggle()

    this.registerWatch(
      watch(
        [
          this.open().item,
          this.status().item
        ],
        () => this.toggle()
      )
    )
  }

  /**
   * Cleanup lifecycle listeners on unmount.
   *
   * Очистка слушателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
  }

  /**
   * Events of pressing a control element.
   *
   * События нажатия на элемент управления.
   * @param event event object / объект события
   * @returns promise that resolves after handling click / промис, завершающийся после обработки клика
   */
  readonly onClick = async (event: WindowEventClickType): Promise<void> => {
    if (!this.props.contextmenu) {
      await this.on(event)
    }
  }

  /**
   * Events of pressing the right mouse button on a control element.
   *
   * События нажатия на правую кнопку мыши на элемент управления.
   * @param event event object / объект события
   * @returns promise that resolves after handling context menu / промис, завершающийся после обработки контекстного меню
   */
  readonly onContextmenu = async (event: WindowEventClickType): Promise<void> => {
    if (this.props.contextmenu) {
      event.preventDefault()
      await this.on(event)
    }
  }

  /**
   * Events of pressing a key.
   *
   * События нажатия на клавишу.
   * @param event event object / объект события
   * @returns promise that resolves after handling keydown / промис, завершающийся после обработки нажатия клавиши
   */
  readonly onKeydown = async (event: WindowEventClickType): Promise<void> => {
    if ((event as KeyboardEvent).isComposing) {
      return
    }

    if (this.isContextmenuKey(event as KeyboardEvent)) {
      event.preventDefault()
      await this.on(event)
    } else if (
      (
        isEnter(event as KeyboardEvent, false)
        || this.isArrowDown(event as KeyboardEvent)
      )
      && !this.open().item.value
    ) {
      event.preventDefault()
      await this.onClick(event)
    } else if (
      this.isTab(event as KeyboardEvent)
      && this.open().item.value
    ) {
      this.startAnimationFrame(() => {
        if (
          this.open().item.value
          && document.activeElement instanceof HTMLElement
        ) {
          void this.verification().update(document.activeElement)
        }
      })
    }
  }

  /**
   * Event of animation end when closing the window.
   *
   * Событие окончания анимации при закрытии окна.
   * @param event transition end event / событие окончания CSS-перехода
   */
  readonly onTransition = (event?: Event): void => this.open().closeForEvent(event)

  /**
   * Starts listening to global events.
   * Skipped in showcase (`embedded`) mode because an embedded window must never close on user interactions.
   *
   * Стартует прослушивание глобальных событий.
   * Пропускается в режиме витрины (`embedded`), так как встроенное окно не должно закрываться действиями пользователя.
   * @returns this instance / текущий экземпляр
   */
  start(): this {
    if (!this.props.embedded && this.hasEventItem('global')) {
      this.startEventItem('global')
    }

    return this
  }

  /**
   * Stop the global event.
   *
   * Остановить глобальное событие.
   * @returns this instance / текущий экземпляр
   */
  stop(): this {
    this.stopEventItem('global')

    return this
  }

  /**
   * Changes the event listening status depending on the window's open status.
   *
   * Изменяет статус прослушивания события в зависимости от статуса открытия окна.
   * @returns this instance / текущий экземпляр
   */
  toggle(): this {
    if (this.hasEventItem('global')) {
      if (
        this.open().item.value
        && this.status().isOpen()
      ) {
        this.start()
      } else {
        this.stop()
      }
    }

    return this
  }

  /**
   * Checks if Shift+F10 asks to open a closed context menu window.
   *
   * Проверяет, просит ли Shift+F10 открыть закрытое окно контекстного меню.
   * @param event event object / объект события
   * @returns true if the context menu shortcut is pressed / true, если нажато сочетание контекстного меню
   */
  protected isContextmenuKey(event: KeyboardEvent): boolean {
    return Boolean(
      this.props.contextmenu
      && event.shiftKey
      && event.key === 'F10'
      && !this.open().item.value
    )
  }

  /**
   * Checks if the down arrow key is pressed.
   *
   * Проверяет, нажата ли стрелка вниз.
   * @param event event object / объект события
   * @returns true if ArrowDown is pressed / true, если нажата стрелка вниз
   */
  protected isArrowDown(event: KeyboardEvent): boolean {
    return Boolean(
      this.props.openOnArrowDown
      && (
        event.code === 'ArrowDown'
        || event.key === 'ArrowDown'
        || event.key === 'Down'
        || event.keyCode === 40
      )
    )
  }

  /**
   * Checks if the tab key is pressed.
   *
   * Проверяет, нажата ли клавиша Tab.
   * @param event event object / объект события
   * @returns true if Tab is pressed / true, если нажата клавиша Tab
   */
  protected isTab(event: KeyboardEvent): boolean {
    return event.key === 'Tab'
      || event.code === 'Tab'
      || event.keyCode === 9
  }

  /**
   * Event activation.
   *
   * Активация события.
   * @param event event object / объект события
   * @returns promise that resolves after activation / промис, завершающийся после активации
   */
  protected async on(event: WindowEventClickType): Promise<void> {
    this.tabIndex().updateOldElement()
    this.client().set(
      getMouseClientX(event as MouseEvent | TouchEvent),
      getMouseClientY(event as MouseEvent | TouchEvent)
    )

    if (this.isContextmenuKey(event as KeyboardEvent)) {
      this.client().update()
    }

    if (event.target instanceof Element) {
      await this.verification().update(event.target as HTMLElement)
    }
  }

  /**
   * Callback of the event when pressing any area for checking and changing the opening state.
   *
   * Callback события при нажатии на любую область для проверки и изменения состояния открытия.
   * @param event event instance / экземпляр события
   * @returns promise that resolves after handling global event / промис, завершающийся после обработки глобального события
   */
  protected readonly onGlobal = async (event?: Event): Promise<void> => {
    if (
      !event
      || (event.type === 'click' && (!this.props.contextmenu || this.open().item.value))
      || (event.type === 'contextmenu' && this.props.contextmenu)
    ) {
      if (event && !(event.target instanceof Element)) {
        return
      }

      if (this.open().item.value) {
        this.flash().setControl(event?.target as HTMLElement)
        try {
          await this.verification().update(event?.target as HTMLElement)
        } finally {
          this.flash().setControl()
        }
      } else {
        this.stopEventItem('global')
      }
    }
  }
}
