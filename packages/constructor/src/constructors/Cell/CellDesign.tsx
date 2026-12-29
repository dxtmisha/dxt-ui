import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFunction
} from '@dxtmisha/functional'

import { Cell } from './Cell'

import type {
  CellPropsBasic
} from './props'
import type {
  CellClasses,
  CellComponents,
  CellEmits,
  CellExpose,
  CellSlots
} from './types'

/**
 * CellDesign handles component integration, styles, classes, and markup rendering for the Cell constructor.
 *
 * CellDesign управляет интеграцией компонентов, стилями, классами и рендерингом разметки для конструктора Cell.
 */
export class CellDesign<
  COMP extends CellComponents,
  EXPOSE extends CellExpose,
  CLASSES extends CellClasses,
  P extends CellPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CellEmits,
    EXPOSE,
    CellSlots,
    CLASSES,
    P
  > {
  /** Cell controller instance / Экземпляр контроллера ячейки (Cell) */
  protected readonly item: Cell

  /**
   * Constructor for CellDesign.
   *
   * Конструктор для CellDesign.
   * @param name class name / имя класса
   * @param props properties / свойства
   * @param options additional design options / дополнительные параметры дизайна
   * @param ItemConstructor class constructor for the cell item / конструктор класса элемента ячейки
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CellEmits, P>,
    ItemConstructor: typeof Cell = Cell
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
   * Renders leading elements container if a leading slot is provided.
   *
   * Рендерит контейнер ведущих элементов, если передан слот leading.
   * @returns array of virtual nodes (VNode) / массив виртуальных узлов (VNode)
   */
  readonly renderLeading = (): VNode[] => {
    if (isFunction(this.slots?.leading)) {
      return [
        h(
          'div',
          this.getKeyClass('contextLeading'),
          this.initSlot('leading', undefined, this.item.classesSub)
        )
      ]
    }

    return []
  }

  /**
   * Renders the text context container containing label, caption, and description.
   *
   * Рендерит контейнер текстового контекста, содержащий метку, подпись и описание.
   * @returns array of virtual nodes (VNode) / массив виртуальных узлов (VNode)
   */
  readonly renderContext = (): VNode[] => {
    const children: VNode[] = [
      ...this.item.callInstance('label', item => item.render(), []),
      ...this.item.callInstance('caption', item => item.render(), []),
      ...this.item.callInstance('description', item => item.render(), [])
    ]

    if (children.length > 0) {
      return [
        h(
          'div',
          this.getKeyClass('context'),
          children
        )
      ]
    }

    return []
  }

  /**
   * Renders trailing elements container if a trailing slot is provided.
   *
   * Рендерит контейнер хвостовых элементов, если передан слот trailing.
   * @returns array of virtual nodes (VNode) / массив виртуальных узлов (VNode)
   */
  readonly renderTrailing = (): VNode[] => {
    if (isFunction(this.slots?.trailing)) {
      return [
        h(
          'div',
          this.getKeyClass('contextTrailing'),
          this.initSlot('trailing', undefined, this.item.classesSub)
        )
      ]
    }

    return []
  }

  /**
   * Renders the inner body container if a body slot is provided.
   *
   * Рендерит контейнер внутреннего тела, если передан слот body.
   * @returns array of virtual nodes (VNode) / массив виртуальных узлов (VNode)
   */
  readonly renderBody = (): VNode[] => {
    if (isFunction(this.slots?.body)) {
      return [
        h(
          'div',
          this.getKeyClass('body'),
          this.initSlot('body', undefined, this.item.classesSub)
        )
      ]
    }

    return []
  }

  /**
   * Initializes exposed interface for the cell component.
   *
   * Инициализирует экспортируемые свойства для компонента ячейки.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('event').expose
    } as EXPOSE
  }

  /**
   * Initializes classes for elements in the cell component.
   *
   * Инициализирует классы для элементов компонента ячейки.
   * @returns object with classes / объект с классами
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        contextLeading: this.naming.getSubClass('contextLeading'),
        context: this.naming.getSubClass('context'),
        contextTrailing: this.naming.getSubClass('contextTrailing'),
        label: this.naming.getSubClass('label'),
        description: this.naming.getSubClass('description'),
        caption: this.naming.getSubClass('caption'),
        icon: this.naming.getSubClass('icon'),
        trailing: this.naming.getSubClass('trailing'),
        body: this.naming.getSubClass('body'),
        loading: this.naming.getSubClass('loading')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the cell component.
   *
   * Инициализирует стили для компонента ячейки.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Main render function for the cell component.
   *
   * Основная функция рендеринга для компонента ячейки.
   * @returns virtual node (VNode) / виртуальный узел (VNode)
   */
  protected initRender(): VNode {
    return h(
      this.item.tag,
      mergeProps(
        // Without the type a button cell would submit the surrounding form; attributes can override it
        this.item.tag === 'button' ? { type: 'button' } : {},
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.item.callInstance('icon', item => item.render(), []),
        ...this.renderLeading(),
        ...this.renderContext(),
        ...this.renderTrailing(),
        ...this.renderBody(),
        ...this.item.callInstance('ripple', item => item.render(), []),
        ...this.item.callInstance('progress', item => item.render(), [])
      ]
    )
  }
}
