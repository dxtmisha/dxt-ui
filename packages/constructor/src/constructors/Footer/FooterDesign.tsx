import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Footer } from './Footer'

import {
  type FooterPropsBasic
} from './props'
import {
  type FooterClasses,
  type FooterComponents,
  type FooterEmits,
  type FooterExpose,
  type FooterSlots
} from './types'

/**
 * FooterDesign rendering and composition class.
 *
 * Класс рендеринга и композиции FooterDesign.
 */
export class FooterDesign<
  COMP extends FooterComponents,
  EXPOSE extends FooterExpose,
  CLASSES extends FooterClasses,
  P extends FooterPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    FooterEmits,
    EXPOSE,
    FooterSlots,
    CLASSES,
    P
  > {
  /** Footer logic constructor / Логический конструктор Footer */
  protected readonly item: Footer

  /**
   * Constructor for creating a FooterDesign instance.
   *
   * Конструктор для создания экземпляра FooterDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FooterEmits, P>,
    ItemConstructor: typeof Footer = Footer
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
   * Renders the root `<footer>` element with the default slot content.
   *
   * Рендерит корневой элемент `<footer>` с содержимым слота по умолчанию.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      this.initSlot('default')
    )
  }
}
