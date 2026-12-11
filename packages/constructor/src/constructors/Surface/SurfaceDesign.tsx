import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Surface } from './Surface'

import type {
  SurfacePropsBasic
} from './props'
import type {
  SurfaceClasses,
  SurfaceComponents,
  SurfaceEmits,
  SurfaceExpose,
  SurfaceSlots
} from './types'

/**
 * SurfaceDesign rendering and composition class.
 * Renders a panel container with an optional Cell header and default content slot.
 *
 * Класс рендеринга и композиции SurfaceDesign.
 * Рендерит контейнер панели с опциональным заголовком Cell и основным слотом содержимого.
 */
export class SurfaceDesign<
  COMP extends SurfaceComponents,
  EXPOSE extends SurfaceExpose,
  CLASSES extends SurfaceClasses,
  P extends SurfacePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SurfaceEmits,
    EXPOSE,
    SurfaceSlots,
    CLASSES,
    P
  > {
  /** Surface logic constructor / Логический конструктор Surface */
  protected readonly item: Surface

  /**
   * Constructor for creating a SurfaceDesign instance.
   *
   * Конструктор для создания экземпляра SurfaceDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SurfaceEmits, P>,
    ItemConstructor: typeof Surface = Surface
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
   * Renders the header Cell component when head content or slots are present.
   *
   * Рендерит компонент заголовка Cell при наличии содержимого или слотов заголовка.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderHead = (): VNode[] => {
    return this.item.callInstance('cell', item => item.render(this.slots), [])
  }

  /**
   * Renders the main body container with the default slot content when present.
   *
   * Рендерит основной контейнер тела с содержимым слота по умолчанию при его наличии.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderBody = (): VNode[] => {
    if (this.slots?.default) {
      return [
        h(
          'div',
          this.getKeyClass('body'),
          this.initSlot('default')
        )
      ]
    }

    return []
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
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
        body: this.naming.getSubClass('body')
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
    const children: VNode[] = [
      ...this.renderHead(),
      ...this.renderBody()
    ]

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }
}
