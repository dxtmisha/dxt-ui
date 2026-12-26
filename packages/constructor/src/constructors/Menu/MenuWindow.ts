// ai-none

import { ref } from 'vue'
import { getLength } from '@dxtmisha/functional'

import type { MenuRequest } from './MenuRequest'

import type { WindowProps } from '../Window'
import type { MenuPropsBasic } from './props'

/**
 * Window manager for Menu component.
 *
 * Класс управления окном для компонента Menu.
 */
export class MenuWindow {
  /** Flag indicating whether lite rendering mode is active / Флаг, указывающий, активен ли упрощенный режим рендеринга */
  readonly lite = ref<boolean>()

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param request getter returning menu request handler / функция, возвращающая обработчик запросов меню
   */
  constructor(
    protected readonly props: Readonly<MenuPropsBasic>,
    protected readonly request: () => MenuRequest
  ) {
  }

  /**
   * Returns extra methods for window management.
   *
   * Возвращает дополнительные методы для управления окном.
   * @returns object with window management methods / объект с методами управления окном
   */
  getExtra(): WindowProps {
    return {
      adaptive: 'menu',
      preparation: this.preparation,
      opening: this.opening,
      closing: this.closing,
      role: 'presentation',
      openOnArrowDown: true
    }
  }

  /**
   * Preparing data before opening the menu.
   *
   * Подготовка данных перед открытием меню.
   * @returns Promise that resolves when preparation is complete / Promise, который разрешается после завершения подготовки
   */
  protected readonly preparation = async (): Promise<void> => {
    const request = this.request()
    await request.preparation()

    const list = request.item.value
    const threshold = Number(this.props.liteThreshold)

    if (
      list
      && Number.isFinite(threshold)
      && threshold > 0
      && threshold <= getLength(list)
    ) {
      this.lite.value = true
    } else if (this.lite.value) {
      this.lite.value = false
    }
  }

  /**
   * Actions performed after opening the window.
   *
   * Действия, выполняемые после открытия окна.
   * @returns Promise that resolves to true when opening actions are complete / Promise, который разрешается в true после завершения действий открытия
   */
  protected readonly opening = async (): Promise<boolean> => {
    this.lite.value = false

    return true
  }

  /**
   * Actions performed when closing the window.
   *
   * Действия, выполняемые при закрытии окна.
   * @returns Promise that resolves to true when closing actions are complete / Promise, который разрешается в true после завершения действий закрытия
   */
  protected readonly closing = async (): Promise<boolean> => {
    this.lite.value = false

    return true
  }
}
