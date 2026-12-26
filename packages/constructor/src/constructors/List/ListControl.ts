// ai-none

import { computed, nextTick, shallowRef, watch, type Ref } from 'vue'
import {
  type ConstrBind,
  DesignLifecycleAbstract,
  EventItem,
  getKey,
  isDomRuntime,
  isInput,
  type ListDataRef
} from '@dxtmisha/functional'

import type { ListGo } from './ListGo'
import type { ListSearch } from './ListSearch'

import type { FieldValidationItem } from '../../types/fieldTypes'
import type { ListProps } from './props'

/** Control keys handled even when the search input is focused / Управляющие клавиши, обрабатываемые даже при фокусе на поле поиска */
const LIST_CONTROL_KEYS = /* #__PURE__ */ new Set<string | number>([
  'ArrowUp',
  38,
  'ArrowDown',
  40,
  'Enter',
  13,
  'Backspace',
  8,
  'Escape',
  'Esc',
  27
])

/**
 * Class for managing keyboard navigation and event handling in list components.
 * Provides keyboard shortcuts, search functionality, and navigation controls.
 *
 * Класс для управления навигацией с клавиатуры и обработкой событий в компонентах списка.
 * Предоставляет клавиатурные сокращения, функциональность поиска и элементы управления навигацией.
 */
export class ListControl extends DesignLifecycleAbstract {
  /**
   * Checks if keyboard control mode is enabled in component properties.
   *
   * Проверяет, включён ли режим клавиатурного управления в свойствах компонента.
   * @param props component properties / свойства компонента
   * @returns true if control mode is enabled / true, если режим управления включён
   */
  static is(props?: Readonly<ListProps>): boolean {
    return Boolean(props?.control && !props?.disabled)
  }

  /**
   * Returns the bindings of the list root shared by all list components:
   * the list is reachable by Tab and listens to the keyboard while it is focused.
   * With external control the list is not focusable, the keyboard is handled from outside.
   *
   * Возвращает привязки корня списка, общие для всех компонентов списков:
   * список доступен по Tab и слушает клавиатуру, пока на нём фокус.
   * При внешнем управлении список не получает фокус, клавиатура обрабатывается снаружи.
   * @param props component properties / свойства компонента
   * @param callControl runs a method of the keyboard control, which is created on the first focus /
   * выполняет метод управления клавиатурой, которое создаётся при первом фокусе
   * @returns root element bindings / привязки корневого элемента
   */
  static getRootBinds(
    props: Readonly<ListProps>,
    callControl: (callback: (control: ListControl) => void) => void
  ): ConstrBind {
    return {
      tabindex: props.disabled || props.control ? undefined : props.tabindex,
      onFocus: () => callControl(control => control.onFocus()),
      onBlur: () => callControl(control => control.onBlur())
    }
  }

  /** Reference to the input element / Ссылка на элемент ввода */
  readonly inputElement = shallowRef<Record<string, unknown>>()

  /**
   * Creates an instance of ListControl for managing keyboard navigation and events.
   *
   * Создает экземпляр ListControl для управления навигацией с клавиатуры и событиями.
   * @param props input data / входные данные
   * @param element reference to the element / ссылка на элемент
   * @param data getter returning list data manager / функция, возвращающая менеджер данных списка
   * @param go getter returning navigation controller / функция, возвращающая контроллер навигации
   * @param search getter returning search functionality controller / функция, возвращающая контроллер функциональности поиска
   */
  constructor(
    protected readonly props: Readonly<ListProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly data: () => ListDataRef,
    protected readonly go: () => ListGo,
    protected readonly search?: () => ListSearch
  ) {
    super()
  }

  /**
   * Checks if the menu is active.
   *
   * Проверяет, активное ли меню.
   * @returns true if control mode is active / true, если режим управления активен
   */
  readonly isActive = computed<boolean>(() => {
    return Boolean(this.props.control && !this.props.disabled)
  })

  /**
   * Handler for the blur event.
   *
   * Обработчик события потери фокуса.
   */
  readonly onBlur = (): void => {
    if (!this.props.control) {
      this.stop()
    }
  }

  /**
   * Handler for the focus event.
   *
   * Обработчик события фокуса.
   */
  readonly onFocus = (): void => {
    if (!this.props.control && !this.props.disabled) {
      this.start()
    }
  }

  /**
   * Handler for the input event.
   *
   * Обработчик события ввода.
   * @param data field validation data / данные валидации поля
   */
  readonly onInput = (data: FieldValidationItem): void => {
    if (!this.props.disabled) {
      this.search?.().set(data.value)
    }
  }

  /** Mount lifecycle hook registering active-state watcher and starting listeners / Хук монтирования, регистрирующий наблюдатель и запускающий слушатели */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        this.isActive,
        (status) => {
          if (status) {
            this.start()
          } else {
            this.stop()
          }
        }
      )
    )

    if (this.isActive.value) {
      this.start()
    }
  }

  /** Cleanup lifecycle resources on unmount / Очистка ресурсов жизненного цикла при размонтировании */
  override readonly onUnmounted = (): void => {
    this.stop()
    this.stopAll()
  }

  /**
   * Checks if the pressed key is a control key.
   *
   * Проверяет, является ли нажатая клавиша управляющей.
   * @param event keyboard event / событие клавиатуры
   * @returns true if it is a control key / true, если клавиша является управляющей
   */
  protected isControlKey(event: KeyboardEvent): boolean {
    const key = getKey(event)

    return key !== undefined && LIST_CONTROL_KEYS.has(key)
  }

  /**
   * Checks if the event target is not an input.
   *
   * Проверяет, не является ли цель события input.
   * @param target selected element / выбранный элемент
   * @returns true if target is not an input / true, если цель не является полем ввода
   */
  protected isNotInput(target: HTMLElement): boolean {
    return !isInput(target)
      || !this.getActiveElement()
  }

  /**
   * Gets the currently active input element with menu control.
   *
   * Получает текущий активный элемент input с управлением меню.
   * @returns active input element or undefined / активный элемент input или undefined
   */
  protected getActiveElement(): HTMLInputElement | undefined {
    if (isDomRuntime()) {
      const element = document.activeElement as HTMLInputElement

      if (
        element
        && element.dataset?.menuControl === '1'
      ) {
        return element
      }
    }

    return undefined
  }

  /**
   * Starts the event.
   *
   * Запускает событие.
   */
  protected start(): void {
    if (!isDomRuntime()) {
      return
    }

    this.registerEventItem(
      'keydown',
      () => new EventItem<HTMLElement, KeyboardEvent>(
        document.body,
        ['keydown', 'keypress'],
        this.on
      )
    )

    const event = this.getEventItem<HTMLElement, KeyboardEvent>('keydown')

    if (event && !event.isActive()) {
      this.go().reset()
      event.start()

      if (this.props.control) {
        nextTick()
          .then(() => {
            if (
              !this.getEventItem('keydown')?.isActive()
              || !isDomRuntime()
            ) {
              return
            }

            this.startAnimationFrame(() => {
              const inputRefValue = this.inputElement.value as
                | HTMLElement
                | { elementHtml?: HTMLElement }
                | undefined
              const element = (isInput(inputRefValue) ? inputRefValue : undefined)
                ?? (inputRefValue && 'elementHtml' in inputRefValue
                  ? inputRefValue.elementHtml?.querySelector<HTMLInputElement>('[data-menu-control="1"]')
                  : undefined)
                ?? this.element.value?.querySelector<HTMLInputElement>('[data-menu-control="1"]')

              if (element) {
                element.focus()
              }
            })
          })
          .catch(() => {})
      }
    }
  }

  /**
   * Stops the event.
   *
   * Останавливает событие.
   */
  protected stop(): void {
    this.stopAnimationFrame()

    if (this.hasEventItem('keydown')) {
      this.stopEventAll()
      this.go().stop()
    }
  }

  /**
   * Updates the search value based on keyboard input.
   *
   * Обновляет значение поиска на основе ввода с клавиатуры.
   * @param event keyboard event / событие клавиатуры
   * @param isAdd indicates if the key should be added to the search string / указывает, следует ли добавлять ключ к строке поиска
   */
  protected updateSearch(event: KeyboardEvent, isAdd: boolean = true): void {
    const element = this.getActiveElement()

    if (element) {
      this.startAnimationFrame(() => {
        this.search?.().set(element.value)
      })
    } else if (isAdd) {
      this.search?.().add(event.key)
    }
  }

  /**
   * Method for tracking keys when a window is open.
   *
   * Метод для отслеживания нажатий при открытом окне.
   * @param event event object / объект события
   */
  protected readonly on = (event: KeyboardEvent): void => {
    if (
      this.props.disabled
      || event.isComposing
    ) {
      return
    }

    const key = getKey(event)

    if (!this.data().getLength()) {
      if (
        key === 'Escape'
        || key === 'Esc'
        || key === 27
      ) {
        event.preventDefault()
        event.stopPropagation()
        this.go().close()
      }

      return
    }

    const isKeypress = event.type === 'keypress'

    if (
      this.isNotInput(event.target as HTMLElement)
      || this.isControlKey(event)
      || !isKeypress
    ) {
      switch (key) {
        case 'Backspace':
        case 8:
          this.updateSearch(event, false)
          break
        case 'ArrowUp':
        case 38:
          event.preventDefault()
          this.go().previous()
          break
        case 'ArrowDown':
        case 40:
          event.preventDefault()
          this.go().next()
          break
        case 'Enter':
        case 13:
          event.preventDefault()
          this.go().open()
          break
        case 'ArrowRight':
        case 39:
          if (!this.getActiveElement()) {
            event.preventDefault()
            this.go().open()
          }
          break
        case 'ArrowLeft':
        case 37:
          if (!this.getActiveElement()) {
            event.preventDefault()
            this.go().close()
          }
          break
        case 'Escape':
        case 'Esc':
        case 27:
          event.preventDefault()
          event.stopPropagation()
          this.go().close()
          break
        case 'Home':
        case 36:
          if (!this.getActiveElement()) {
            event.preventDefault()
            this.go().first()
          }
          break
        case 'End':
        case 35:
          if (!this.getActiveElement()) {
            event.preventDefault()
            this.go().last()
          }
          break
        case ' ':
        case 'Space':
        case 32:
          if (!this.getActiveElement()) {
            event.preventDefault()
            this.go().open()
          }
          break
        default:
          if (
            isKeypress
            && !event.ctrlKey
            && !event.metaKey
            && !event.altKey
            && event.key?.length === 1
          ) {
            this.updateSearch(event, true)
          }
          break
      }
    } else {
      this.updateSearch(event, isKeypress)
    }
  }
}
