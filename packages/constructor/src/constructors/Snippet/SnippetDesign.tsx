import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Snippet } from './Snippet'

import {
  type SnippetPropsBasic
} from './props'
import {
  type SnippetClasses,
  type SnippetComponents,
  type SnippetEmits,
  type SnippetExpose,
  type SnippetSlots
} from './types'

/**
 * SnippetDesign rendering and composition class.
 *
 * Класс рендеринга и композиции SnippetDesign.
 */
export class SnippetDesign<
  COMP extends SnippetComponents,
  EXPOSE extends SnippetExpose,
  CLASSES extends SnippetClasses,
  P extends SnippetPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SnippetEmits,
    EXPOSE,
    SnippetSlots,
    CLASSES,
    P
  > {
  /** Snippet logic constructor / Логический конструктор Snippet */
  protected readonly item: Snippet

  /**
   * Constructor for creating a SnippetDesign instance.
   *
   * Конструктор для создания экземпляра SnippetDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SnippetEmits, P>,
    ItemConstructor: typeof Snippet = Snippet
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
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      copy: () => this.item.i('event').copy()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        content: this.naming.getSubClass('content'),
        button: this.naming.getSubClass('button'),
        status: this.naming.getSubClass('status')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: [
            this.classes?.value.main,
            this.item.callInstance('skeletonBackground', item => item.classes, {})
          ],
          style: this.styles?.value
        }
      ),
      [
        ...this.item.i('content').render(),
        ...this.item.callInstance(
          'button',
          item => item.render(undefined, undefined, () => this.item.isCopyable()),
          []
        ),
        ...this.item.i('status').render()
      ]
    )
  }
}
