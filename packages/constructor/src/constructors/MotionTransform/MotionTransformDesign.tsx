import { h, mergeProps, shallowRef, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MotionTransform } from './MotionTransform'

import type {
  MotionTransformPropsBasic
} from './props'
import type {
  MotionTransformClasses,
  MotionTransformComponents,
  MotionTransformEmits,
  MotionTransformExpose,
  MotionTransformSlots
} from './types'

/**
 * MotionTransformDesign handles component integration, styles, classes, and markup rendering for the MotionTransform constructor.
 *
 * MotionTransformDesign управляет интеграцией компонентов, стилями, классами и рендерингом разметки для конструктора MotionTransform.
 */
export class MotionTransformDesign<
  COMP extends MotionTransformComponents,
  EXPOSE extends MotionTransformExpose,
  CLASSES extends MotionTransformClasses,
  P extends MotionTransformPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MotionTransformEmits,
    EXPOSE,
    MotionTransformSlots,
    CLASSES,
    P
  > {
  /** Substrate context element / Элемент подложки контекста */
  protected readonly elementContext = shallowRef<HTMLDivElement>()
  /** MotionTransform controller instance / Экземпляр контроллера MotionTransform */
  protected readonly item: MotionTransform

  /**
   * Constructor for MotionTransformDesign.
   *
   * Конструктор для MotionTransformDesign.
   * @param name class name / имя класса
   * @param props properties / свойства
   * @param options additional design options / дополнительные параметры дизайна
   * @param ItemConstructor class constructor for the transform item / конструктор класса элемента трансформации
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MotionTransformEmits, P>,
    ItemConstructor: typeof MotionTransform = MotionTransform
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
      this.emits,
      undefined,
      this.elementContext
    )
  }

  /**
   * Rendering the main element.
   *
   * Рендеринг главного элемента.
   * @returns rendered main element virtual node list / список виртуальных узлов главного элемента
   */
  readonly renderMain = (): VNode[] => {
    return [
      h(
        'div',
        mergeProps(
          this.getAttrs(),
          {
            ref: this.element,
            key: 'main',
            class: this.classes?.value.main,
            style: this.styles?.value,
            onTransitionend: this.item.i('event').onTransitionend
          }
        ),
        [
          ...this.renderHead(),
          ...this.renderBody()
        ]
      )
    ]
  }

  /**
   * Rendering the title.
   *
   * Рендеринг заголовка.
   * @returns rendered head virtual node list / список виртуальных узлов заголовка
   */
  readonly renderHead = (): VNode[] => {
    return [
      h(
        'div',
        {
          class: this.classes?.value.head,
          ...this.item.bindsHead
        },
        this.initSlot('head', undefined, this.item.slotData)
      )
    ]
  }

  /**
   * Rendering the content.
   *
   * Рендеринг содержимого.
   * @returns rendered body virtual node list / список виртуальных узлов тела
   */
  readonly renderBody = (): VNode[] => {
    if (
      this.props.inDom
      || this.item.i('state').isShow()
    ) {
      return [
        h(
          this.props.tagBody ?? 'div',
          {
            class: this.classes?.value.body,
            ...this.item.bindsBody
          },
          this.initSlot('body', undefined, this.item.slotData)
        )
      ]
    }

    return []
  }

  /**
   * Rendering the background.
   *
   * Рендеринг задника.
   * @returns rendered scrim virtual node list / список виртуальных узлов задника
   */
  readonly renderScrim = (): VNode[] => {
    if (this.item.i('state').teleport.value) {
      return [
        h('div', this.getKeyClass('scrim'))
      ]
    }

    return []
  }

  /**
   * Initializes exposed interface for the transform component.
   *
   * Инициализирует экспортируемые свойства для компонента трансформации.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {
      getOpen: () => this.item.i('state').open.value,
      isShow: () => this.item.i('state').isShow(),

      setOpen: (open: boolean) => this.item.i('go').to(open),
      toOpen: () => this.item.i('go').open(),
      toClose: () => this.item.i('go').close(),
      toggle: () => this.item.i('go').toggle()
    } as EXPOSE
  }

  /**
   * Initializes classes for elements in the transform component.
   *
   * Инициализирует классы для элементов компонента трансформации.
   * @returns object with classes / объект с классами
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        context: this.naming.getSubClass('context'),
        head: this.naming.getSubClass('head'),
        body: this.naming.getSubClass('body'),
        backdrop: this.naming.getSubClass('backdrop'),
        scrim: this.naming.getSubClass('scrim'),
        clickNone: this.naming.getSubClass('clickNone')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the transform component.
   *
   * Инициализирует стили для компонента трансформации.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Main render function for the transform component.
   *
   * Основная функция рендеринга для компонента трансформации.
   * @returns virtual node (VNode) / виртуальный узел (VNode)
   */
  protected initRender(): VNode {
    const children: VNode[] = [
      ...this.renderMain(),
      ...this.renderScrim()
    ]

    return h(
      'div',
      {
        ref: this.elementContext,
        class: this.classes?.value.context
      },
      this.item.i('teleport').render(
        children,
        { disabled: !this.item.i('state').teleport.value }
      )
    )
  }
}
