import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapControls } from './MapControls'

import type { MapControlsPropsBasic } from './props'
import type {
  MapControlsClasses,
  MapControlsComponents,
  MapControlsEmits,
  MapControlsExpose,
  MapControlsSlots
} from './types'

/**
 * MapControlsDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MapControlsDesign.
 */
export class MapControlsDesign<
  COMP extends MapControlsComponents,
  EXPOSE extends MapControlsExpose,
  CLASSES extends MapControlsClasses,
  P extends MapControlsPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapControlsEmits,
    EXPOSE,
    MapControlsSlots,
    CLASSES,
    P
  > {
  /** MapControls logic constructor / Логический конструктор MapControls */
  protected readonly item: MapControls

  /**
   * Constructor for creating a MapControlsDesign instance.
   *
   * Конструктор для создания экземпляра MapControlsDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapControlsEmits, P>,
    ItemConstructor: typeof MapControls = MapControls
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
   * Renders an action button (fit markers / fullscreen) using connected `button` or native fallback.
   *
   * Рендерит кнопку действия через подключённый компонент `button` или нативный `<button>`.
   * @param key unique render key / уникальный ключ рендеринга
   * @param binds button bindings / привязки кнопки
   * @param fallbackLabel fallback visible text when no icon or button component is connected / резервная подпись
   * @returns array of button VNodes / массив VNode кнопки
   */
  readonly renderActionButton = (
    key: string,
    binds: ConstrBind,
    fallbackLabel?: string
  ): VNode[] => {
    const mergedBinds = mergeProps(
      this.props.buttonAttrs ?? {},
      binds,
      { class: this.classes?.value.button }
    )
    const componentNodes = this.components?.render(
      'button',
      mergedBinds,
      undefined,
      key
    )

    if (componentNodes && componentNodes.length > 0) {
      return componentNodes
    }

    const nativeBinds = { ...mergedBinds }
    delete nativeBinds.icon
    delete nativeBinds.selected

    return [
      h('button', { key, ...nativeBinds }, fallbackLabel)
    ]
  }

  /**
   * Renders declarative child controls when no custom `#default` slot is supplied.
   *
   * Рендерит декларативные дочерние контролы, если не передан пользовательский слот `#default`.
   * @returns array of control VNodes / массив VNode контролов
   */
  readonly renderAutoControls = (): VNode[] => {
    const children: VNode[] = []
    const primaryControls: VNode[] = [
      ...this.item.callInstanceArray(
        'mapControlZoom',
        item => item.render(undefined, undefined, () => this.item.isZoomShown() && item.is)
      ),
      ...this.item.callInstanceArray(
        'mapControlGeolocation',
        item => item.render(undefined, undefined, () => this.item.isGeolocationShown() && item.is)
      ),
      ...this.item.callInstanceArray(
        'mapControlMapType',
        item => item.render(undefined, undefined, () => this.item.isMapTypeShown() && item.is)
      )
    ]

    if (primaryControls.length > 0) {
      children.push(
        h(
          'div',
          {
            key: 'primary',
            class: this.classes?.value.item
          },
          primaryControls
        )
      )
    }

    if (this.props.showFitMarkers) {
      children.push(
        ...this.renderActionButton(
          'fitMarkers',
          this.item.fitMarkersButtonBinds,
          this.item.i('text').mapFitMarkers
        )
      )
    }

    if (this.props.showFullscreen) {
      const text = this.item.i('text')
      children.push(
        ...this.renderActionButton(
          'fullscreen',
          this.item.fullscreenButtonBinds,
          this.item.isFullscreen() ? text.mapFullscreenExit : text.mapFullscreen
        )
      )
    }

    children.push(
      ...this.item.callInstanceArray(
        'mapControlScale',
        item => item.render(undefined, undefined, () => this.item.isScaleShown() && item.is)
      )
    )

    return children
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
        item: this.naming.getSubClass('item'),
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
    return {} as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const slot = this.initSlot('default', undefined, {
      disabled: this.item.isDisabled(),
      isFullscreen: this.item.isFullscreen()
    })
    const children = slot ? [slot] : this.renderAutoControls()

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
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
