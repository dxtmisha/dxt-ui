import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapControlZoom } from './MapControlZoom'

import type { MapControlZoomPropsBasic } from './props'
import type {
  MapControlZoomClasses,
  MapControlZoomComponents,
  MapControlZoomEmits,
  MapControlZoomExpose,
  MapControlZoomSlots
} from './types'

/**
 * MapControlZoomDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MapControlZoomDesign.
 */
export class MapControlZoomDesign<
  COMP extends MapControlZoomComponents,
  EXPOSE extends MapControlZoomExpose,
  CLASSES extends MapControlZoomClasses,
  P extends MapControlZoomPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapControlZoomEmits,
    EXPOSE,
    MapControlZoomSlots,
    CLASSES,
    P
  > {
  /** MapControlZoom logic constructor / Логический конструктор MapControlZoom */
  protected readonly item: MapControlZoom

  /**
   * Constructor for creating a MapControlZoomDesign instance.
   *
   * Конструктор для создания экземпляра MapControlZoomDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapControlZoomEmits, P>,
    ItemConstructor: typeof MapControlZoom = MapControlZoom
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
   * Renders the optional numeric zoom readout.
   *
   * Рендерит опциональное отображение числового уровня масштаба.
   * @returns level VNode or undefined / VNode индикатора масштаба или undefined
   */
  readonly renderLevel = (): VNode | undefined => {
    if (!this.props.showLevel) {
      return undefined
    }

    const zoom = Math.round(this.item.zoom)
    const slot = this.initSlot('level', undefined, { zoom })

    return h(
      'span',
      {
        key: 'level',
        class: this.classes?.value.level,
        ...this.item.levelBinds
      },
      slot ? [slot] : String(zoom)
    )
  }

  /**
   * Renders the zoom-in button using connected `button` component or native `<button>` fallback.
   *
   * Рендерит кнопку увеличения через подключённый компонент `button` или нативный `<button>`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderZoomInButton = (): VNode[] => this.renderButton(
    'zoomIn',
    this.item.zoomInButtonBinds,
    this.item.isZoomInDisabled(),
    '+'
  )

  /**
   * Renders the zoom-out button using connected `button` component or native `<button>` fallback.
   *
   * Рендерит кнопку уменьшения через подключённый компонент `button` или нативный `<button>`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderZoomOutButton = (): VNode[] => this.renderButton(
    'zoomOut',
    this.item.zoomOutButtonBinds,
    this.item.isZoomOutDisabled(),
    '−'
  )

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
        button: this.naming.getSubClass('button'),
        level: this.naming.getSubClass('level')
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
    const children: VNode[] = [
      ...this.renderZoomInButton()
    ]
    const level = this.renderLevel()

    if (level) {
      children.push(level)
    }

    children.push(...this.renderZoomOutButton())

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

  /**
   * Renders a zoom action button using the connected `button` component or a native `<button>` fallback.
   *
   * Рендерит кнопку масштабирования через подключённый компонент `button` или нативный `<button>`.
   * @param slotName slot and render key name / имя слота и ключа рендеринга
   * @param buttonBinds button attributes and listeners / привязки и обработчики кнопки
   * @param disabled whether the button is disabled / отключена ли кнопка
   * @param fallbackLabel text label for native `<button>` fallback / текстовая метка для нативной кнопки
   * @returns array of VNodes / массив VNode
   */
  protected renderButton(
    slotName: 'zoomIn' | 'zoomOut',
    buttonBinds: ConstrBind,
    disabled: boolean,
    fallbackLabel: string
  ): VNode[] {
    const binds = mergeProps(
      this.props.buttonAttrs ?? {},
      buttonBinds,
      { class: this.classes?.value.button }
    )
    const slot = this.initSlot(slotName, undefined, {
      zoom: this.item.zoom,
      disabled
    })
    const componentNodes = this.components?.render(
      'button',
      binds,
      slot ? { default: () => [slot] } : undefined,
      slotName
    )

    if (componentNodes && componentNodes.length > 0) {
      return componentNodes
    }

    const nativeBinds = { ...binds }
    delete nativeBinds.icon

    return [
      h('button', { key: slotName, ...nativeBinds }, slot ? [slot] : fallbackLabel)
    ]
  }
}
