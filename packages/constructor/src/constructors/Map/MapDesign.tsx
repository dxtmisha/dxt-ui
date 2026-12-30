import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isObjectNotArray
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { MapControlPosition } from '../../types/mapTypes'
import { Map } from './Map'

import type { MapPropsBasic } from './props'
import type {
  MapClasses,
  MapComponents,
  MapEmits,
  MapExpose,
  MapSlots
} from './types'

/**
 * MapDesign rendering and composition class.
 * Assembles the map stage, provider canvas mount container, modular custom controls layer
 * (supporting both slot-composed `MapControls`/`MapControl*`/`MapMarker`/`MapOverlay` and
 * zero-boilerplate declarative controls), corner slots, loading, error, and empty overlays.
 *
 * Класс рендеринга и композиции MapDesign.
 * Собирает сцену карты, контейнер монтирования провайдера, слой модульных элементов управления
 * (поддерживая как слотовую композицию `MapControls`/`MapControl*`/`MapMarker`/`MapOverlay`,
 * так и декларативный режим), угловые слоты и состояния загрузки, ошибки и пустой карты.
 */
export class MapDesign<
  COMP extends MapComponents,
  EXPOSE extends MapExpose,
  CLASSES extends MapClasses,
  P extends MapPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapEmits,
    EXPOSE,
    MapSlots,
    CLASSES,
    P
  > {
  /** Map logic orchestrator / Логический оркестратор Map */
  protected readonly item: Map

  /**
   * Constructor for creating a MapDesign instance.
   *
   * Конструктор для создания экземпляра MapDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapEmits, P>,
    ItemConstructor: typeof Map = Map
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
   * Renders the DOM container where the map provider mounts its interactive canvas.
   *
   * Рендерит DOM-контейнер, в который провайдер карт монтирует интерактивный холст.
   * @returns canvas VNode / VNode контейнера карты
   */
  readonly renderCanvas = (): VNode => {
    return h(
      'div',
      {
        key: 'canvas',
        ref: this.item.canvasElement,
        class: this.classes?.value.canvas
      }
    )
  }

  /**
   * Renders custom `#controls` slot or auto-rendered `MapControls` toolbar.
   *
   * Рендерит пользовательский слот `#controls` или автоматическую панель `MapControls`.
   * @returns controls VNode or undefined / VNode слоя контролов или undefined
   */
  readonly renderControls = (): VNode | undefined => {
    const customControls = this.initSlot('controls', undefined, this.item.slotData)

    if (customControls) {
      return h(
        'div',
        {
          key: 'controls',
          class: this.classes?.value.controls
        },
        [customControls]
      )
    }

    if (!this.item.isAutoControlsShown()) {
      return undefined
    }

    const autoControlsNodes = this.item.callInstance('controls', item => item.render(), [])

    if (autoControlsNodes.length === 0) {
      return undefined
    }

    return h(
      'div',
      {
        key: 'controls',
        class: this.classes?.value.controls
      },
      autoControlsNodes
    )
  }

  /**
   * Renders the 4 corner control slots (`topStart`, `topEnd`, `bottomStart`, `bottomEnd`)
   * plus the auto-rendered search and scale controls in their configured corners.
   *
   * Рендерит 4 угловых слота контролов (`topStart`, `topEnd`, `bottomStart`, `bottomEnd`)
   * и автоматические контролы поиска и линейки масштаба в выбранных углах.
   * @returns array of corner wrapper VNodes / массив VNode угловых контейнеров
   */
  readonly renderCorners = (): VNode[] => {
    const corners: Array<{
      position: MapControlPosition
      classKey: 'controlsTopStart' | 'controlsTopEnd' | 'controlsBottomStart' | 'controlsBottomEnd'
    }> = [
      { position: 'topStart', classKey: 'controlsTopStart' },
      { position: 'topEnd', classKey: 'controlsTopEnd' },
      { position: 'bottomStart', classKey: 'controlsBottomStart' },
      { position: 'bottomEnd', classKey: 'controlsBottomEnd' }
    ]
    const scalePosition = this.props.scalePosition ?? 'bottomStart'
    const searchPosition = this.props.searchPosition ?? 'topStart'
    const nodes: VNode[] = []

    for (const corner of corners) {
      const children: VNode[] = []
      const slot = this.initSlot(corner.position, undefined, this.item.slotData)

      if (corner.position === searchPosition && this.item.isAutoSearchShown()) {
        children.push(...this.item.callInstance('searchControl', item => item.render(), []))
      }

      if (slot) {
        children.push(slot)
      }

      if (corner.position === scalePosition && this.item.isAutoScaleShown()) {
        children.push(...this.item.callInstance('scaleControl', item => item.render(), []))
      }

      if (children.length > 0) {
        nodes.push(
          h(
            'div',
            {
              key: corner.classKey,
              class: this.classes?.value[corner.classKey]
            },
            children
          )
        )
      }
    }

    return nodes
  }

  /**
   * Renders empty state overlay or custom `#empty` slot when no coordinates or markers exist.
   *
   * Рендерит пустое состояние или пользовательский слот `#empty`, если не заданы координаты и метки.
   * @returns empty VNode or undefined / VNode пустого состояния или undefined
   */
  readonly renderEmpty = (): VNode | undefined => {
    if (!this.item.isEmpty() || this.item.isError()) {
      return undefined
    }

    const slot = this.initSlot('empty', undefined, this.item.slotData)
    const iconNodes = this.props.iconEmpty
      ? (this.components?.render(
          'icon',
          mergeProps(this.props.iconAttrs ?? {}, {
            icon: this.props.iconEmpty,
            ...AriaStaticInclude.hidden(true)
          }),
          undefined,
          'emptyIcon'
        ) ?? [])
      : []
    const content: VNode[] = slot
      ? [slot]
      : [
          ...iconNodes,
          h('span', { key: 'emptyText' }, this.item.getEmptyText())
        ]

    return h(
      'div',
      {
        key: 'empty',
        class: this.classes?.value.empty
      },
      content
    )
  }

  /**
   * Renders error state overlay or custom `#error` slot with a retry button.
   *
   * Рендерит оверлей ошибки или пользовательский слот `#error` с кнопкой повтора.
   * @returns error VNode or undefined / VNode ошибки или undefined
   */
  readonly renderError = (): VNode | undefined => {
    if (!this.item.isError()) {
      return undefined
    }

    const slot = this.initSlot('error', undefined, this.item.slotData)
    const retryBinds = mergeProps(this.props.buttonAttrs ?? {}, this.item.retryButtonBinds)
    const componentButton = this.components?.render('button', retryBinds, undefined, 'retryButton')
    let retryButton: VNode[]

    if (componentButton && componentButton.length > 0) {
      retryButton = componentButton
    } else {
      const nativeBinds = { ...retryBinds }
      delete nativeBinds.label
      retryButton = [h('button', { key: 'retryButton', ...nativeBinds }, this.item.i('text').retry)]
    }

    const iconNodes = this.props.iconError
      ? (this.components?.render(
          'icon',
          mergeProps(this.props.iconAttrs ?? {}, {
            icon: this.props.iconError,
            ...AriaStaticInclude.hidden(true)
          }),
          undefined,
          'errorIcon'
        ) ?? [])
      : []
    const content: VNode[] = slot
      ? [slot]
      : [
          ...iconNodes,
          h('span', { key: 'errorText' }, this.item.getErrorText()),
          ...retryButton
        ]

    return h(
      'div',
      {
        key: 'error',
        class: this.classes?.value.error,
        ...AriaStaticInclude.role('alert')
      },
      content
    )
  }

  /**
   * Renders loading indicator overlay or custom `#loading` slot.
   *
   * Рендерит оверлей загрузки или пользовательский слот `#loading`.
   * @returns loading VNode or undefined / VNode загрузки или undefined
   */
  readonly renderLoading = (): VNode | undefined => {
    if (!this.item.isLoading()) {
      return undefined
    }

    const slot = this.initSlot('loading', undefined, this.item.slotData)
    const userLoading = isObjectNotArray(this.props.loading) ? this.props.loading : {}
    const progressNodes = slot
      ? undefined
      : this.components?.render(
          'progress',
          mergeProps({ circular: true, visible: true }, userLoading),
          undefined,
          'loadingProgress'
        )
    const content = slot
      ? [slot]
      : (progressNodes && progressNodes.length > 0
          ? progressNodes
          : [h('span', { key: 'loadingText' }, this.item.i('text').loading)])

    return h(
      'div',
      {
        key: 'loading',
        class: this.classes?.value.loading,
        ...AriaStaticInclude.role('status'),
        ...AriaStaticInclude.live('polite')
      },
      content
    )
  }

  /**
   * Renders persistent `#overlay` slot content over the map stage.
   *
   * Рендерит постоянный слот `#overlay` поверх сцены карты.
   * @returns overlay VNode or undefined / VNode оверлея или undefined
   */
  readonly renderOverlay = (): VNode | undefined => {
    const slot = this.initSlot('overlay', undefined, this.item.slotData)

    if (!slot) {
      return undefined
    }

    return h(
      'div',
      {
        key: 'overlay',
        class: this.classes?.value.overlay
      },
      [slot]
    )
  }

  /**
   * Renders the inner map stage containing canvas, declarative slot children, controls, and overlays.
   *
   * Рендерит внутреннюю сцену карты с контейнером, слотовыми дочерними элементами, контролами и оверлеями.
   * @returns stage VNode / VNode сцены
   */
  readonly renderStage = (): VNode => {
    const children: VNode[] = [
      this.renderCanvas()
    ]

    if (this.item.isRender()) {
      this.initSlot('default', children, this.item.slotData)
    }

    const controls = this.renderControls()
    if (controls) {
      children.push(controls)
    }

    const corners = this.renderCorners()
    if (corners.length > 0) {
      children.push(...corners)
    }

    const overlay = this.renderOverlay()
    if (overlay) {
      children.push(overlay)
    }

    const loading = this.renderLoading()
    if (loading) {
      children.push(loading)
    }

    const error = this.renderError()
    if (error) {
      children.push(error)
    }

    const empty = this.renderEmpty()
    if (empty) {
      children.push(empty)
    }

    return h(
      'div',
      {
        key: 'stage',
        class: this.classes?.value.stage
      },
      children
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
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        stage: this.naming.getSubClass('stage'),
        canvas: this.naming.getSubClass('canvas'),
        controls: this.naming.getSubClass('controls'),
        controlsTopStart: this.naming.getSubClass('controlsTopStart'),
        controlsTopEnd: this.naming.getSubClass('controlsTopEnd'),
        controlsBottomStart: this.naming.getSubClass('controlsBottomStart'),
        controlsBottomEnd: this.naming.getSubClass('controlsBottomEnd'),
        overlay: this.naming.getSubClass('overlay'),
        loading: this.naming.getSubClass('loading'),
        error: this.naming.getSubClass('error'),
        empty: this.naming.getSubClass('empty')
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
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [this.renderStage()]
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
