// ai-none

import type { Ref } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'

import type { WindowClassesData } from './WindowClassesData'
import { __WINDOW_TYPE_BODY_NAME } from './basicTypes'
import type { WindowProps } from './props'

/** Type body tokens indicating floating menu display / Токены типа тела, указывающие на отображение всплывающего меню */
const WINDOW_MENU_TOKENS = ['--MENU--'] as const

/** Type body tokens indicating menu or responsive menu-window display / Токены типа тела, указывающие на меню или адаптивное меню-окно */
const WINDOW_MENU_WINDOW_TOKENS = ['--MENU--', '--MENU-WINDOW--'] as const

/** Adaptive prop fallbacks indicating floating menu mode / Запасные значения свойства adaptive для режима всплывающего меню */
const WINDOW_MENU_ADAPTIVE = ['menu'] as const

/** Adaptive prop fallbacks indicating menu or menu-window mode / Запасные значения свойства adaptive для режима меню или меню-окна */
const WINDOW_MENU_WINDOW_ADAPTIVE = ['menu', 'menuWindow'] as const

/** Type body tokens indicating static mode / Токены типа тела, указывающие на статичный режим */
const WINDOW_STATIC_TOKENS = ['--STATIC--'] as const

/** Adaptive prop fallbacks indicating static mode / Запасные значения свойства adaptive для статичного режима */
const WINDOW_STATIC_ADAPTIVE = ['static'] as const

/**
 * A class for working with elements.
 *
 * Класс для работы с элементами.
 */
export class WindowElement {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element the element of the window itself / элемент самого окна
   * @param classes function returning an object for working with classes and searching for elements / функция, возвращающая объект для работы с классами и поиском элементов
   */
  constructor(
    protected readonly props: Readonly<WindowProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly classes: () => WindowClassesData
  ) {
  }

  /**
   * Checks if the main element exists.
   *
   * Проверяет, есть ли главный элемент.
   * @returns true if main element exists / true, если главный элемент существует
   */
  isMain(): boolean {
    return Boolean(this.element.value)
  }

  /**
   * Checks if the element has a menu body type (`--MENU--`, or also `--MENU-WINDOW--` when enabled).
   * Falls back to `props.adaptive` for this window's main element when `--sys-type-body` is empty.
   *
   * Проверяет, имеет ли элемент тип тела меню (`--MENU--`, а также `--MENU-WINDOW--` при включении).
   * Использует `props.adaptive` как запасной вариант для главного элемента этого окна при пустом `--sys-type-body`.
   * @param element target element (defaults to the main window element) / целевой элемент (по умолчанию главный элемент окна)
   * @param includeMenuWindow whether to also match `--MENU-WINDOW--` / учитывать ли также `--MENU-WINDOW--`
   * @returns true if menu type matches / true, если тип меню совпадает
   */
  isMenuType(
    element: HTMLElement | undefined = this.getMain(),
    includeMenuWindow: boolean = false
  ): boolean {
    return this.isTypeBodyMatch(
      includeMenuWindow ? WINDOW_MENU_WINDOW_TOKENS : WINDOW_MENU_TOKENS,
      includeMenuWindow ? WINDOW_MENU_WINDOW_ADAPTIVE : WINDOW_MENU_ADAPTIVE,
      element
    )
  }

  /**
   * Checks if the element has a static body type (`--STATIC--`).
   * Falls back to `props.adaptive === 'static'` for this window's main element when `--sys-type-body` is empty.
   *
   * Проверяет, имеет ли элемент статичный тип тела (`--STATIC--`).
   * Использует `props.adaptive === 'static'` как запасной вариант для главного элемента этого окна при пустом `--sys-type-body`.
   * @param element target element (defaults to the main window element) / целевой элемент (по умолчанию главный элемент окна)
   * @returns true if static type matches / true, если статичный тип совпадает
   */
  isStaticType(element: HTMLElement | undefined = this.getMain()): boolean {
    return this.isTypeBodyMatch(
      WINDOW_STATIC_TOKENS,
      WINDOW_STATIC_ADAPTIVE,
      element
    )
  }

  /**
   * Returns the reactive reference to the main element.
   *
   * Возвращает реактивную ссылку на главный элемент.
   * @returns reactive reference to the main element / реактивная ссылка на главный элемент
   */
  getElement(): Ref<HTMLDivElement | undefined> {
    return this.element
  }

  /**
   * Returns the main element.
   *
   * Возвращает главный элемент.
   * @returns main element or undefined / главный элемент или undefined
   */
  getMain(): HTMLDivElement | undefined {
    return this.element.value
  }

  /**
   * Returns the control element of the current component.
   *
   * Возвращает элемент управления текущего компонента.
   * @returns control element or undefined / элемент управления или undefined
   */
  getControl(): HTMLElement | undefined {
    return this.classes().findControl()
  }

  /**
   * Returns the dimensions of the control element.
   *
   * Возвращает размеры элемента управления.
   * @returns bounding rect of control element or undefined / прямоугольник размеров элемента управления или undefined
   */
  getControlRect(): DOMRect | undefined {
    return this.getControl()?.getBoundingClientRect()
  }

  /**
   * Returns the body element of the window.
   *
   * Возвращает элемент тела окна.
   * @returns body element or undefined / элемент тела или undefined
   */
  getBody(): HTMLDivElement | undefined {
    return this.classes().findBody()
  }

  /**
   * Returns the dimensions of the window's body element.
   *
   * Возвращает размеры элемента тела окна.
   * @returns bounding rect of body element or undefined / прямоугольник размеров тела окна или undefined
   */
  getBodyRect(): DOMRect | undefined {
    return this.getBody()?.getBoundingClientRect()
  }

  /**
   * Returns the window context element.
   *
   * Возвращает элемент контекста окна.
   * @returns body context element or undefined / элемент контекста окна или undefined
   */
  getBodyContext(): HTMLDivElement | undefined {
    return this.classes().findBodyContext()
  }

  /**
   * Returns the computed `--sys-type-body` CSS variable value for the given element.
   *
   * Возвращает вычисленное значение CSS-переменной `--sys-type-body` для указанного элемента.
   * @param element target element (defaults to the main window element) / целевой элемент (по умолчанию главный элемент окна)
   * @returns trimmed CSS variable value or empty string / обрезанное значение CSS-переменной или пустая строка
   */
  getTypeBody(element: HTMLElement | undefined = this.getMain()): string {
    if (element && isDomRuntime()) {
      return getComputedStyle(element)
        .getPropertyValue(__WINDOW_TYPE_BODY_NAME)
        .trim()
    }

    return ''
  }

  /**
   * Checks whether the element matches one of the computed `--sys-type-body` tokens,
   * falling back to `props.adaptive` only for this window's own main element when the token is empty.
   *
   * Проверяет, соответствует ли элемент одному из вычисленных токенов `--sys-type-body`,
   * используя `props.adaptive` в качестве запасного варианта только для собственного главного элемента окна при пустом токене.
   * @param tokens CSS body-type tokens to match / токены CSS типа тела для проверки
   * @param adaptiveValues adaptive prop fallback values / запасные значения свойства adaptive
   * @param element target element / целевой элемент
   * @returns true if the element matches / true, если элемент соответствует заданному типу
   */
  protected isTypeBodyMatch(
    tokens: readonly string[],
    adaptiveValues: readonly string[],
    element: HTMLElement | undefined
  ): boolean {
    if (!element) {
      return false
    }

    const typeBody = this.getTypeBody(element)

    if (typeBody) {
      return tokens.some(token => typeBody.includes(token))
    }

    return element === this.getMain()
      && adaptiveValues.includes(this.props.adaptive ?? '')
  }
}
