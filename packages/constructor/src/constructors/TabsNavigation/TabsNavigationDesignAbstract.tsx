import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  forOwn,
  type ListDataFullItem
} from '@dxtmisha/functional'

import type { HorizontalScrollComponentInclude, HorizontalScrollControlItem } from '../HorizontalScroll'
import type { TabItemPropsBasic } from '../TabItem'
import { TabsNavigation } from './TabsNavigation'

import {
  type TabsNavigationPropsBasic
} from './props'
import {
  type TabsNavigationClasses,
  type TabsNavigationEmits,
  type TabsNavigationExpose,
  type TabsNavigationSlots
} from './types'

/**
 * TabsNavigationDesignAbstract handles the visual layout, HTML rendering, and slot integration of TabsNavigation.
 * It maps data models into DOM nodes using HorizontalScroll and TabItem components.
 *
 * TabsNavigationDesignAbstract управляет визуальной разметкой, HTML-рендерингом и интеграцией слотов TabsNavigation.
 * Преобразует модели данных в DOM-узлы с использованием компонентов HorizontalScroll и TabItem.
 *
 * @template COMP type describing component configuration / тип, описывающий конфигурацию компонентов
 * @template EXPOSE type describing exposed API structure / тип, описывающий структуру экспортируемого API
 * @template CLASSES type describing CSS classes map / тип, описывающий карту CSS-классов
 * @template P type describing properties interface / тип, описывающий интерфейс свойств
 */
export abstract class TabsNavigationDesignAbstract<
  COMP extends HorizontalScrollComponentInclude,
  EXPOSE extends TabsNavigationExpose,
  CLASSES extends TabsNavigationClasses,
  P extends TabsNavigationPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    TabsNavigationEmits,
    EXPOSE,
    TabsNavigationSlots,
    CLASSES,
    P
  > {
  /** TabsNavigation business logic instance / Экземпляр бизнес-логики TabsNavigation */
  protected readonly item: TabsNavigation

  /** Sub-component key used for rendering individual tab items / Ключ субкомпонента для рендеринга отдельных элементов вкладок */
  protected abstract readonly itemComponent: keyof COMP & string

  /**
   * Constructor for initializing the design renderer.
   *
   * Конструктор для инициализации отрисовщика дизайна.
   * @param name component tag class name / имя класса тега компонента
   * @param props reactive input properties / реактивные входные свойства
   * @param options additional construction configuration options / дополнительные параметры конфигурации сборки
   * @param ItemConstructor reference constructor of the business logic / конструктор ссылки бизнес-логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TabsNavigationEmits, P>,
    ItemConstructor: typeof TabsNavigation = TabsNavigation
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Helper method for rendering a single tab item with appropriate bindings and selection classes.
   *
   * Вспомогательный метод для рендеринга отдельного элемента вкладки с соответствующими привязками и классами выбора.
   * @param props horizontal scroll control parameters / параметры контроля горизонтальной прокрутки
   * @param item single full tab list item state data / данные состояния одного элемента списка вкладок
   * @returns VNode of single rendered tab item / VNode одного отрендеренного элемента вкладки
   */
  readonly renderItem = (
    props: HorizontalScrollControlItem,
    item: ListDataFullItem<TabItemPropsBasic>
  ): VNode | undefined => {
    const isSelected = this.item.i('selected').isSelected(item.index)
    const itemClass = this.classes?.value.item
    const tagBind = this.props.tag !== undefined
      ? { tag: this.props.tag }
      : {}

    return this.components?.renderOne(
      this.itemComponent,
      mergeProps(
        this.props.itemAttrs ?? {},
        item,
        props.binds,
        tagBind,
        {
          key: item.index,
          id: this.item.i('ids').getIdByValue(item.value),
          onClick: this.item.onClick,
          onClickTo: this.item.i('event').onClickTo,
          class: [
            itemClass,
            isSelected ? props.classItemSelected : undefined
          ]
        }
      )
    )
  }

  /**
   * Helper method for rendering the list of tab items inside the scrollable container.
   * When leading or trailing slots are present, tabs are wrapped in an inner role="tablist" container
   * so non-tab slot controls remain outside role="tablist" per WAI-ARIA.
   *
   * Вспомогательный метод для рендеринга списка вкладок внутри прокручиваемого контейнера.
   * При наличии слотов leading или trailing вкладки оборачиваются во внутренний контейнер role="tablist",
   * чтобы контролы слотов оставались за пределами role="tablist" согласно WAI-ARIA.
   * @param props horizontal scroll control parameters / параметры контроля горизонтальной прокрутки
   * @returns array of VNodes containing leading slot, list items, and trailing slot / массив VNode, содержащий ведущий слот, элементы списка и замыкающий слот
   */
  readonly renderList = (
    props: HorizontalScrollControlItem
  ): VNode[] => {
    const items: VNode[] = []

    this.item.i('data').fullData.value.forEach((item) => {
      const node = this.renderItem(props, item)

      if (node) {
        items.push(node)
      }
    })

    if (!this.hasSideSlots()) {
      return items
    }

    const { tablistAttrs } = this.getSplitAttrs()
    const children: VNode[] = []

    this.initSlot('leading', children)

    children.push(
      h(
        'div',
        mergeProps(
          { key: 'tablist' },
          tablistAttrs,
          this.item.binds
        ),
        items
      )
    )

    this.initSlot('trailing', children)

    return children
  }

  /**
   * Checks whether leading or trailing slots are provided.
   *
   * Проверяет, переданы ли слоты leading или trailing.
   * @returns true if leading or trailing slot exists / true, если задан слот leading или trailing
   */
  protected hasSideSlots(): boolean {
    return Boolean(this.slots?.leading || this.slots?.trailing)
  }

  /**
   * Splits external attributes into ARIA attributes for role="tablist" and remaining root attributes.
   *
   * Разделяет внешние атрибуты на ARIA-атрибуты для role="tablist" и остальные корневые атрибуты.
   * @returns object with rootAttrs and tablistAttrs / объект с rootAttrs и tablistAttrs
   */
  protected getSplitAttrs(): {
    rootAttrs: Record<string, unknown>
    tablistAttrs: Record<string, unknown>
  } {
    const rootAttrs: Record<string, unknown> = {}
    const tablistAttrs: Record<string, unknown> = {}

    forOwn(this.getAttrs(), (value, key) => {
      if (String(key).startsWith('aria-')) {
        tablistAttrs[key] = value
      } else {
        rootAttrs[key] = value
      }
    })

    return {
      rootAttrs,
      tablistAttrs
    }
  }

  /**
   * Initializes exposed API methods to the parent template or context.
   *
   * Инициализирует методы API, экспортируемые в родительский шаблон или контекст.
   * @returns object containing exposed API maps / объект, содержащий карты экспортируемого API
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Generates and returns custom inline CSS styles map.
   *
   * Генерирует и возвращает карту пользовательских встроенных стилей CSS.
   * @returns object containing inline CSS rules / объект, содержащий встроенные правила CSS
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Main entry point for rendering the whole tab navigation component hierarchy.
   *
   * Главная точка входа для рендеринга всей иерархии компонентов навигации вкладок.
   * @returns array of VNodes representing scrollable wrapper with list items / массив VNode, представляющих прокручиваемую обертку с элементами списка
   */
  protected initRender(): VNode[] {
    const rootProps = this.hasSideSlots()
      ? mergeProps(
          this.getSplitAttrs().rootAttrs,
          {
            class: this.classes?.value.main,
            style: this.styles?.value
          }
        )
      : mergeProps(
          this.getAttrs(),
          this.item.binds,
          {
            class: this.classes?.value.main,
            style: this.styles?.value
          }
        )

    return this.item.i('scroll').render(
      { default: this.renderList },
      rootProps
    )
  }
}
