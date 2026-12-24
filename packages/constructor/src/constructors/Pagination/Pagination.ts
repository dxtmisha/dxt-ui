import { getCurrentInstance, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  getElementId,
  type DesignName
} from '@dxtmisha/functional'

import { AreaInclude } from '../../classes/AreaInclude'
import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { FocusDirectionInclude } from '../../classes/FocusDirection/FocusDirectionInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'

import { PaginationButton } from './PaginationButton'
import { PaginationEvent } from './PaginationEvent'
import { PaginationMenuRows } from './PaginationMenuRows'
import { PaginationPage } from './PaginationPage'

import type { AriaList } from '../../types/ariaTypes'
import type { PaginationProps } from './props'
import type { PaginationComponents, PaginationEmits, PaginationSlots } from './types'

/** Pagination dependency constructors type / Тип конструкторов зависимостей Pagination */
export type PaginationConstructors = {
  /** Area manager constructor / Конструктор менеджера области */
  area: typeof AreaInclude
  /** Button configurations manager constructor / Конструктор менеджера конфигураций кнопок */
  button: typeof PaginationButton
  /** Pagination event router constructor / Конструктор маршрутизатора событий пагинации */
  event: typeof PaginationEvent
  /** Native click event manager constructor / Конструктор менеджера стандартных событий клика */
  eventClick: typeof EventClickInclude
  /** Directional keyboard focus navigation constructor / Конструктор направленной клавиатурной навигации фокуса */
  focusDirection: typeof FocusDirectionInclude
  /** Rows-per-page menu manager constructor / Конструктор менеджера меню выбора количества строк */
  menuRows: typeof PaginationMenuRows
  /** Model rows synchronizer constructor / Конструктор синхронизатора модели количества строк */
  modelRows: typeof ModelInclude<number>
  /** Model value synchronizer constructor / Конструктор синхронизатора модели активной страницы */
  modelValue: typeof ModelInclude<number>
  /** Page calculation and state manager constructor / Конструктор менеджера вычислений и состояния страниц */
  page: typeof PaginationPage
  /** Text and localization registry manager constructor / Конструктор менеджера реестра текстов и локализации */
  text: typeof TextInclude
}

/**
 * Pagination orchestrator class coordinating page calculations, rows-per-page menu,
 * navigation buttons, events, area context, and WAI-ARIA bindings
 * with lazy dependency instantiation and unified lifecycle management.
 *
 * Класс-оркестратор Pagination, координирующий расчёты страниц, меню выбора количества строк,
 * кнопки навигации, события, контекст области и WAI-ARIA привязки
 * с ленивой инициализацией зависимостей и единым управлением жизненным циклом.
 */
export class Pagination extends DesignLogicAbstract<
  HTMLDivElement,
  PaginationComponents,
  PaginationEmits,
  PaginationSlots,
  PaginationProps,
  PaginationConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<PaginationConstructors> = {
    area: {
      item: AreaInclude,
      parameters: () => [this.props]
    },
    button: {
      item: PaginationButton,
      parameters: () => [
        this.props,
        () => this.i('event'),
        () => this.i('page'),
        () => this.i('text')
      ]
    },
    event: {
      item: PaginationEvent,
      parameters: () => [
        () => this.i('eventClick'),
        () => this.i('modelRows'),
        () => this.i('modelValue'),
        () => this.i('page'),
        this.emits
      ]
    },
    eventClick: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        undefined,
        this.emits
      ]
    },
    focusDirection: {
      item: FocusDirectionInclude,
      parameters: () => [
        () => this.element.value?.querySelector<HTMLElement>(`.${this.naming.getSubClass('navigation')}`) ?? undefined,
        `.${this.naming.getSubClass('button')}:not(:disabled)`,
        `.${this.naming.getDesign()}-button--selected`,
        `${this.naming.getDesign()}-button--focus`
      ]
    },
    menuRows: {
      item: PaginationMenuRows,
      canCreate: () => PaginationMenuRows.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('event'),
        () => this.i('page'),
        () => this.i('text')
      ]
    },
    modelRows: {
      item: ModelInclude<number>,
      parameters: () => [
        'rows',
        this.emits
      ]
    },
    modelValue: {
      item: ModelInclude<number>,
      parameters: () => [
        'value',
        this.emits
      ]
    },
    page: {
      item: PaginationPage,
      parameters: () => [
        this.props,
        () => this.i('text'),
        () => this.i('modelValue')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /** Prefix of the button identifiers / Префикс идентификаторов кнопок */
  protected readonly id: string = getElementId()

  /**
   * Constructor for orchestrating the Pagination logic subsystems.
   * Eagerly instantiates the area provider synchronously during setup so Vue provide() registers cleanly.
   *
   * Конструктор для координации логических подсистем компонента пагинации.
   * Синхронно инициализирует провайдер области во время setup для корректной регистрации Vue provide().
   * @param props input reactive properties / входные реактивные свойства
   * @param element root HTML element reference / ссылка на корневой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components helper object for dynamic component rendering / вспомогательный объект для динамического рендеринга компонентов
   * @param slots slot definition descriptors / дескрипторы определений слотов
   * @param emits Vue callback emitter function / функция генерации событий Vue
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла компонента
   */
  constructor(
    props: Readonly<PaginationProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<PaginationComponents, PaginationProps>,
    slots?: PaginationSlots,
    emits?: ConstrEmit<PaginationEmits>,
    constructors?: Partial<PaginationConstructors>,
    hasLifecycle: boolean = true
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      hasLifecycle
    )

    if (getCurrentInstance()) {
      this.i('area')
    }
  }

  /**
   * Returns WAI-ARIA attributes for the root navigation landmark.
   *
   * Возвращает WAI-ARIA атрибуты для корневого ориентира навигации.
   * @returns ARIA attributes dictionary / словарь ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('navigation'),
      ...AriaStaticInclude.label(this.i('text').pagination)
    }
  }

  /**
   * Returns binding attributes for the root container element.
   * Keyboard focus lives on the buttons, so the container takes no focus of its own.
   *
   * Возвращает атрибуты привязки для корневого контейнера.
   * Клавиатурный фокус находится на кнопках, поэтому сам контейнер фокус не получает.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Returns binding attributes for the panel of page buttons: it is a single Tab stop
   * and arrows move the active button.
   *
   * Возвращает атрибуты привязки для панели кнопок страниц: она является одной Tab-остановкой,
   * а стрелки перемещают активную кнопку.
   * @returns panel bindings / привязки панели
   */
  get navigationBinds(): ConstrBind {
    return {
      ...AriaStaticInclude.role('toolbar'),
      ...AriaStaticInclude.label(this.i('text').pagination),
      ...this.i('focusDirection').binds
    }
  }

  /**
   * Returns binding attributes of a panel button. The identifier lets `aria-activedescendant` point to it.
   *
   * Возвращает атрибуты привязки кнопки панели. Идентификатор позволяет `aria-activedescendant` ссылаться на неё.
   * @param type button type / тип кнопки
   * @param value button value / значение кнопки
   * @returns button bindings / привязки кнопки
   */
  getNavigationItemBinds(type: string, value: unknown): ConstrBind {
    return this.i('focusDirection').bindsItem({
      id: type === 'page' ? `${this.id}-page-${value}` : `${this.id}-${type}`
    })
  }

  /**
   * Checks whether the pagination container should be rendered based on hideIfOne and total page count.
   * A rows menu that can still split the list keeps the container, so the choice can be undone.
   *
   * Проверяет, должен ли рендериться контейнер пагинации с учётом hideIfOne и общего числа страниц.
   * Меню строк, способное разделить список, сохраняет контейнер, чтобы выбор можно было отменить.
   * @returns true if pagination should be rendered / true, если пагинация должна рендериться
   */
  isRender(): boolean {
    return !this.props.hideIfOne
      || this.i('page').pagesCount > 1
      || this.isRowsChoice()
  }

  /**
   * Checks whether the rows menu offers a value smaller than the total item count.
   *
   * Проверяет, есть ли в меню строк значение меньше общего количества элементов.
   * @returns true if the list can be split into pages / true, если список можно разделить на страницы
   */
  protected isRowsChoice(): boolean {
    return PaginationMenuRows.is(this.props)
      && this.i('page').count > Math.min(...(this.props.menuRows ?? []))
  }
}
