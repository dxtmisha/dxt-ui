import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapControlGeolocation } from './MapControlGeolocation'

import type { MapControlGeolocationPropsBasic } from './props'
import type {
  MapControlGeolocationClasses,
  MapControlGeolocationComponents,
  MapControlGeolocationEmits,
  MapControlGeolocationExpose,
  MapControlGeolocationSlots
} from './types'

/**
 * MapControlGeolocationDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MapControlGeolocationDesign.
 */
export class MapControlGeolocationDesign<
  COMP extends MapControlGeolocationComponents,
  EXPOSE extends MapControlGeolocationExpose,
  CLASSES extends MapControlGeolocationClasses,
  P extends MapControlGeolocationPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapControlGeolocationEmits,
    EXPOSE,
    MapControlGeolocationSlots,
    CLASSES,
    P
  > {
  /** MapControlGeolocation logic constructor / Логический конструктор MapControlGeolocation */
  protected readonly item: MapControlGeolocation

  /**
   * Constructor for creating a MapControlGeolocationDesign instance.
   *
   * Конструктор для создания экземпляра MapControlGeolocationDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapControlGeolocationEmits, P>,
    ItemConstructor: typeof MapControlGeolocation = MapControlGeolocation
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
   * Renders the geolocation button using connected `button` component or native `<button>` fallback.
   *
   * Рендерит кнопку геолокации через подключённый компонент `button` или нативный `<button>`.
   * @returns array of button VNodes / массив VNode кнопки
   */
  readonly renderButton = (): VNode[] => {
    const binds = mergeProps(
      this.props.buttonAttrs ?? {},
      this.item.buttonBinds,
      { class: this.classes?.value.button }
    )
    const slot = this.initSlot('default', undefined, {
      loading: this.item.isLoading(),
      disabled: this.item.isDisabled()
    })
    const componentNodes = this.components?.render(
      'button',
      binds,
      slot ? { default: () => [slot] } : undefined,
      'geolocation'
    )

    if (componentNodes && componentNodes.length > 0) {
      return componentNodes
    }

    const nativeBinds = { ...binds }
    delete nativeBinds.icon
    delete nativeBinds.loading

    return [
      h('button', { key: 'geolocation', ...nativeBinds }, slot ? [slot] : this.item.i('text').mapGeolocation)
    ]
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
        button: this.naming.getSubClass('button')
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
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.renderButton()
    )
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
