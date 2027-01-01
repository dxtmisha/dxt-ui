import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ArticleContent } from './ArticleContent'

import {
  type ArticleContentPropsBasic
} from './props'
import {
  type ArticleContentClasses,
  type ArticleContentComponents,
  type ArticleContentEmits,
  type ArticleContentExpose,
  type ArticleContentSlots
} from './types'

/**
 * ArticleContentDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ArticleContentDesign.
 */
export class ArticleContentDesign<
  COMP extends ArticleContentComponents,
  EXPOSE extends ArticleContentExpose,
  CLASSES extends ArticleContentClasses,
  P extends ArticleContentPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ArticleContentEmits,
    EXPOSE,
    ArticleContentSlots,
    CLASSES,
    P
  > {
  /** ArticleContent logic constructor / Логический конструктор ArticleContent */
  protected readonly item: ArticleContent

  /**
   * Constructor for creating a ArticleContentDesign instance.
   *
   * Конструктор для создания экземпляра ArticleContentDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ArticleContentEmits, P>,
    ItemConstructor: typeof ArticleContent = ArticleContent
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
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
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const html = this.item.getHtml()
    const slot = this.slots?.default

    return h(
      this.props.tag ?? 'div',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings(),
        { class: this.item.callInstance('skeleton', item => item.classes, {}) },
        html === undefined ? {} : { innerHTML: html }
      ),
      html === undefined && slot ? [slot({})] : undefined
    )
  }
}
