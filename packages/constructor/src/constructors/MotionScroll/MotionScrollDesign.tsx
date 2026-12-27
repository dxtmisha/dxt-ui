import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isDomRuntime,
  isObjectNotArray
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MotionScroll } from './MotionScroll'

import type { MotionScrollPropsBasic } from './props'
import type {
  MotionScrollClasses,
  MotionScrollComponents,
  MotionScrollEmits,
  MotionScrollExpose,
  MotionScrollSlots
} from './types'

/**
 * MotionScrollDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MotionScrollDesign.
 */
export class MotionScrollDesign<
  COMP extends MotionScrollComponents,
  EXPOSE extends MotionScrollExpose,
  CLASSES extends MotionScrollClasses,
  P extends MotionScrollPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MotionScrollEmits,
    EXPOSE,
    MotionScrollSlots,
    CLASSES,
    P
  > {
  /** MotionScroll logic orchestrator / Логический оркестратор MotionScroll */
  protected readonly item: MotionScroll

  /**
   * Constructor for creating a MotionScrollDesign instance.
   *
   * Конструктор для создания экземпляра MotionScrollDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MotionScrollEmits, P>,
    ItemConstructor: typeof MotionScroll = MotionScroll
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
   * Renders the top edge sentinel element.
   *
   * Рендерит верхний сенсорный элемент границы.
   * @returns sentinel VNode / VNode сенсорного элемента
   */
  readonly renderSentinelTop = (): VNode => {
    return h('div', {
      ref: this.item.sentinelTop,
      class: this.classes?.value.sentinelTop,
      ...AriaStaticInclude.hidden(true)
    })
  }

  /**
   * Renders the scrollable content wrapper containing the default slot.
   *
   * Рендерит обёртку прокручиваемого содержимого со слотом по умолчанию.
   * @returns content wrapper VNode / VNode обёртки содержимого
   */
  readonly renderContent = (): VNode => {
    const children: VNode[] = []

    this.initSlot('default', children, this.item.slotData)

    return h(
      'div',
      {
        class: this.classes?.value.content
      },
      children
    )
  }

  /**
   * Renders the bottom edge sentinel element.
   *
   * Рендерит нижний сенсорный элемент границы.
   * @returns sentinel VNode / VNode сенсорного элемента
   */
  readonly renderSentinelBottom = (): VNode => {
    return h('div', {
      ref: this.item.sentinelBottom,
      class: this.classes?.value.sentinelBottom,
      ...AriaStaticInclude.hidden(true)
    })
  }

  /**
   * Initializes exposed properties and methods.
   *
   * Инициализирует открытые свойства и методы.
   * @returns exposed API / экспортируемое API
   */
  protected initExpose(): EXPOSE {
    return {
      getPage: () => this.item.i('state').getPage(),
      setPage: (page: number) => this.item.i('state').setPage(page),
      scrollToPage: (page: number) => this.item.i('observer').scrollToPage(page),
      scrollToTop: () => this.item.i('observer').scrollToTop(),
      scrollToBottom: () => this.item.i('observer').scrollToBottom(),
      isAtMin: () => this.item.i('state').isAtMin(),
      isAtMax: () => this.item.i('state').isAtMax()
    } as EXPOSE
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        content: this.naming.getSubClass('content'),
        sentinelTop: this.naming.getSubClass('sentinelTop'),
        sentinelBottom: this.naming.getSubClass('sentinelBottom')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Resolves the underlying scrollable HTMLDivElement from either a native element or a Scrollbar component instance.
   *
   * Извлекает базовый прокручиваемый HTMLDivElement из нативного элемента или экземпляра компонента Scrollbar.
   * @param instance template ref target / цель ссылки ref
   */
  protected readonly setContainerElement = (instance: unknown): void => {
    if (isDomRuntime() && instance instanceof HTMLElement) {
      this.element.value = instance as HTMLDivElement
      return
    }

    if (isObjectNotArray(instance)) {
      const componentInstance = instance as { elementHtml?: HTMLDivElement, $el?: HTMLDivElement }
      this.element.value = componentInstance.elementHtml ?? componentInstance.$el
      return
    }

    this.element.value = undefined
  }

  /**
   * Renders the root scroll container using ScrollbarInclude when connected, or a native fallback element.
   *
   * Рендерит корневой контейнер прокрутки через ScrollbarInclude при подключении или нативный элемент по умолчанию.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    const binds = mergeProps(
      this.getAttrs(),
      {
        ref: this.setContainerElement,
        class: this.classes?.value.main,
        style: this.styles?.value
      }
    )
    const renderChildren = (): VNode[] => [
      this.renderSentinelTop(),
      this.renderContent(),
      this.renderSentinelBottom()
    ]

    return this.item.callInstance(
      'scrollbar',
      item => item.render(renderChildren, binds, this.item.tag)[0]!,
      () => h(this.item.tag, binds, renderChildren())
    )
  }
}
