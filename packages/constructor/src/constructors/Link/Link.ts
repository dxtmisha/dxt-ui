import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'
import { getClassTagAStatic } from '../../functions/getClassTagAStatic'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { LabelInclude } from '../../classes/LabelInclude'

import { IconTrailingInclude } from '../Icon'

import type { AriaList } from '../../types/ariaTypes'
import type { LinkPropsBasic } from './props'
import type { LinkComponents, LinkEmits, LinkSlots } from './types'

/** Link dependency constructors type / Тип конструкторов зависимостей Link */
export type LinkConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Event click constructor / Конструктор события клика */
  event: typeof EventClickInclude
  /** Icon trailing constructor / Конструктор иконки и завершающей иконки */
  icon: typeof IconTrailingInclude
  /** Label constructor / Конструктор метки */
  label: typeof LabelInclude
}

/**
 * Link class for managing the business logic of a lightweight anchor link component (orchestrator).
 * Always renders an `<a>` element and coordinates label, leading and trailing icons, enabled state, ARIA attributes, and click events.
 *
 * Класс Link для управления бизнес-логикой лёгкого компонента ссылки (оркестратор).
 * Всегда рендерит элемент `<a>` и координирует метку, ведущую и завершающую иконки, состояние активности, ARIA-атрибуты и события клика.
 */
export class Link extends DesignLogicAbstract<
  HTMLAnchorElement,
  LinkComponents,
  LinkEmits,
  LinkSlots,
  LinkPropsBasic,
  LinkConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<LinkConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    icon: {
      item: IconTrailingInclude,
      canCreate: () => IconTrailingInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ disabled: this.props.disabled }),
        { noPointerEvents: true },
        () => ({ noPointerEvents: Boolean(this.props.readonly) })
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    }
  }

  /**
   * Returns list of ARIA properties for the link component.
   *
   * Возвращает список ARIA-свойств для компонента Link.
   * @returns list of ARIA properties / список свойств ARIA
   */
  get aria(): AriaList {
    const aria: AriaList = {
      ...AriaStaticInclude.label(this.props.ariaLabel)
    }
    const enabled = this.i('enabled')

    if (!this.isLink()) {
      return {
        tabindex: enabled.isDisabled ? '-1' : '0',
        ...aria,
        ...AriaStaticInclude.role('button'),
        ...AriaStaticInclude.disabled(!enabled.isEnabled)
      }
    }

    if (!enabled.isEnabled) {
      return {
        ...aria,
        ...AriaStaticInclude.role('link'),
        ...AriaStaticInclude.disabled(true),
        tabindex: enabled.isDisabled ? '-1' : '0'
      }
    }

    return aria
  }

  /**
   * Returns attributes for the main anchor element.
   *
   * Возвращает атрибуты для главного элемента ссылки.
   * @returns main element properties / свойства главного элемента
   */
  get binds(): ConstrBind {
    return {
      'data-value': this.props.value,
      ...this.eventList,
      ...this.aria
    }
  }

  /**
   * Returns dynamic status classes for the main element.
   *
   * Возвращает динамические классы состояний для главного элемента.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('icon')]: this.callInstanceBoolean('icon', item => item.isIcon()),
      [getClassTagAStatic(this.naming.getDesign())]: true
    }
  }

  /**
   * Returns event and href bindings for the link component.
   *
   * Возвращает привязки событий и ссылки для компонента Link.
   * @returns object of events and href / объект событий и ссылки
   */
  get eventList(): ConstrBind {
    const event = this.i('event')
    const events: ConstrBind = {
      ...(this.i('enabled').isEnabled ? event.href : {}),
      onClick: this.onClick
    }

    if (!this.isLink()) {
      events.onKeydown = event.onKeydown
    }

    return events
  }

  /**
   * Checks whether the link navigates via href or router route.
   *
   * Проверяет, выполняет ли ссылка переход через href или маршрут роутера.
   * @returns true if href or to is defined / true, если заданы href или to
   */
  protected isLink(): boolean {
    return Boolean(this.props.href || this.props.to)
  }

  /**
   * Handles click events and blocks activation when the link is readonly.
   *
   * Обрабатывает события клика и блокирует активацию, когда ссылка находится в режиме только для чтения.
   * @param event mouse event object / объект события мыши
   */
  protected readonly onClick = (event: MouseEvent): void => {
    if (this.i('enabled').isReadonly) {
      event.preventDefault()
      return
    }

    this.i('event').onClick(event)
  }
}
