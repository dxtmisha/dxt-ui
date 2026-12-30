import { type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapOverlay } from './MapOverlay'

import type { MapOverlayPropsBasic } from './props'
import type {
  MapOverlayClasses,
  MapOverlayComponents,
  MapOverlayEmits,
  MapOverlayExpose,
  MapOverlaySlots
} from './types'

/**
 * MapOverlayDesign rendering class.
 * Renderless declarative constructor that registers a geometric overlay in parent `Map` context.
 *
 * Класс рендеринга MapOverlayDesign.
 * Декларативный безрендерный конструктор, регистрирующий геометрический слой в контексте родительского `Map`.
 */
export class MapOverlayDesign<
  COMP extends MapOverlayComponents,
  EXPOSE extends MapOverlayExpose,
  CLASSES extends MapOverlayClasses,
  P extends MapOverlayPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    MapOverlayEmits,
    EXPOSE,
    MapOverlaySlots,
    CLASSES,
    P
  > {
  /** MapOverlay logic constructor / Логический конструктор MapOverlay */
  protected readonly item: MapOverlay

  /**
   * Constructor for creating a MapOverlayDesign instance.
   *
   * Конструктор для создания экземпляра MapOverlayDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapOverlayEmits, P>,
    ItemConstructor: typeof MapOverlay = MapOverlay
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
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Renderless overlay returns no DOM nodes.
   *
   * Безрендерный слой не создаёт DOM-узлов.
   * @returns empty VNode list / пустой массив VNode
   */
  protected initRender(): VNode[] {
    return []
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
}
