import { type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapMarker } from './MapMarker'

import type { MapMarkerPropsBasic } from './props'
import type {
  MapMarkerClasses,
  MapMarkerComponents,
  MapMarkerEmits,
  MapMarkerExpose,
  MapMarkerSlots
} from './types'

/**
 * MapMarkerDesign rendering class.
 * Renderless declarative constructor that registers a marker in parent `Map` context.
 *
 * Класс рендеринга MapMarkerDesign.
 * Декларативный безрендерный конструктор, регистрирующий метку в контексте родительского `Map`.
 */
export class MapMarkerDesign<
  COMP extends MapMarkerComponents,
  EXPOSE extends MapMarkerExpose,
  CLASSES extends MapMarkerClasses,
  P extends MapMarkerPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    MapMarkerEmits,
    EXPOSE,
    MapMarkerSlots,
    CLASSES,
    P
  > {
  /** MapMarker logic constructor / Логический конструктор MapMarker */
  protected readonly item: MapMarker

  /**
   * Constructor for creating a MapMarkerDesign instance.
   *
   * Конструктор для создания экземпляра MapMarkerDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapMarkerEmits, P>,
    ItemConstructor: typeof MapMarker = MapMarker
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
   * Renderless marker returns no DOM nodes.
   *
   * Безрендерная метка не создаёт DOM-узлов.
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
