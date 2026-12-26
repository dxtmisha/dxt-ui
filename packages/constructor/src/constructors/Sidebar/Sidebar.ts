import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { ModelInclude } from '../../classes/ModelInclude'
import { TabIndexInclude } from '../../classes/TabIndexInclude'
import { TextInclude } from '../../classes/TextInclude'

import { SidebarAdaptive } from './SidebarAdaptive'
import { SidebarEvents } from './SidebarEvents'
import { SidebarState } from './SidebarState'

import type { AriaList } from '../../types/ariaTypes'
import type { SidebarProps } from './props'
import type {
  SidebarComponents,
  SidebarEmits,
  SidebarExpose,
  SidebarSlots
} from './types'

/** Sidebar dependency constructors type / Тип конструкторов зависимостей Sidebar */
export type SidebarConstructors = {
  /** Adaptive view constructor / Конструктор адаптивного вида */
  adaptive: typeof SidebarAdaptive
  /** Events constructor / Конструктор событий */
  events: typeof SidebarEvents
  /** Model of the open property / Модель свойства open */
  model: typeof ModelInclude<boolean>
  /** Panel state constructor / Конструктор состояния панели */
  state: typeof SidebarState
  /** Focus management constructor / Конструктор управления фокусом */
  tabIndex: typeof TabIndexInclude
  /** Text constructor / Конструктор текстов */
  text: typeof TextInclude
}

/**
 * Orchestrator of the side panel. The panel has no content of its own: it shows the slot,
 * hides and opens over the page, and stays visible on the screens set by the `adaptive` property.
 *
 * Оркестратор боковой панели. Собственного содержимого у панели нет: она показывает слот,
 * скрывается и открывается поверх страницы и всегда видна на экранах, заданных свойством `adaptive`.
 */
export class Sidebar extends DesignLogicAbstract<
  HTMLDivElement,
  SidebarComponents,
  SidebarEmits,
  SidebarSlots,
  SidebarProps,
  SidebarConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SidebarConstructors> = {
    adaptive: {
      item: SidebarAdaptive,
      parameters: () => [
        this.props,
        () => this.element.value
      ]
    },
    events: {
      item: SidebarEvents,
      parameters: () => [
        () => this.i('state'),
        () => this.i('tabIndex'),
        () => this.element.value
      ]
    },
    model: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'open',
        this.emits
      ]
    },
    state: {
      item: SidebarState,
      parameters: () => [
        this.props,
        () => this.i('adaptive'),
        () => this.i('model'),
        this.isMounted
      ]
    },
    tabIndex: {
      item: TabIndexInclude,
      parameters: () => [this.element]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<SidebarProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<SidebarComponents, SidebarProps>,
    slots?: SidebarSlots,
    emits?: ConstrEmit<SidebarEmits>,
    constructors?: Partial<SidebarConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    // Start during setup in this order: the screen is read before the focus is decided
    this.i('adaptive')
    this.i('events')
  }

  /**
   * ARIA attributes of the root. It is a dialog only while it covers the page, a dialog always has a name.
   *
   * ARIA-атрибуты корня. Диалогом он является, только пока перекрывает страницу, имя у диалога есть всегда.
   * @returns ARIA attributes / ARIA-атрибуты
   */
  get aria(): AriaList {
    const modal = this.i('state').isModal()

    return {
      'role': modal ? 'dialog' : undefined,
      'aria-modal': modal ? 'true' : undefined,
      'aria-label': modal ? this.props.ariaLabel || this.i('text').navigation : undefined
    }
  }

  /**
   * ARIA attributes of the panel, it names the landmark of the always visible view.
   *
   * ARIA-атрибуты панели, она задаёт имя области всегда видимого вида.
   * @returns ARIA attributes / ARIA-атрибуты
   */
  get ariaPanel(): AriaList {
    return {
      'aria-label': this.props.ariaLabel
    }
  }

  /**
   * Bindings of the root element. While it covers the page, it can hold the focus,
   * so the keyboard still works when the content has nothing to focus.
   *
   * Привязки корневого элемента. Пока он перекрывает страницу, он может удерживать фокус,
   * поэтому клавиатура работает, даже когда в содержимом не на чем сфокусироваться.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria,
      tabindex: this.i('state').isModal() ? -1 : undefined,
      onKeydown: this.i('events').closeByKey,
      onTouchmove: this.i('events').holdPage
    }
  }

  /**
   * Values for the class.
   *
   * Значения для класса.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('open')]: this.i('state').isOpen(),
      [this.naming.getStatusClass('animated')]: this.i('state').isAnimated()
    }
  }

  /**
   * Exposed API of the panel.
   *
   * Экспортируемое API панели.
   * @returns exposed methods / экспортируемые методы
   */
  get expose(): SidebarExpose {
    return {
      getOpen: () => this.i('state').isOpen(),
      setOpen: this.i('state').setOpen,
      toOpen: this.i('state').toOpen,
      toClose: this.i('state').close,
      toggle: this.i('state').toggle
    }
  }

  /**
   * Tag of the panel.
   *
   * Тег панели.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag ?? 'aside'
  }
}
