import { type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { TextInclude } from '../../classes/TextInclude'

import type { AriaList } from '../../types/ariaTypes'
import type { MapControlZoomPropsBasic } from './props'
import type {
  MapControlZoomComponents,
  MapControlZoomEmits,
  MapControlZoomExpose,
  MapControlZoomSlots
} from './types'

/**
 * MapControlZoom dependency constructors type.
 *
 * Тип конструкторов зависимостей MapControlZoom.
 */
export type MapControlZoomConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Logic orchestrator for custom map zoom in/out controls (`MapControlZoom`).
 * Connects automatically to parent `Map` via `MapContext` or works standalone via props and events.
 *
 * Оркестратор логики пользовательских кнопок масштабирования карты (`MapControlZoom`).
 * Автоматически подключается к родительскому `Map` через `MapContext` или работает автономно через props и события.
 */
export class MapControlZoom extends DesignLogicAbstract<
  HTMLDivElement,
  MapControlZoomComponents,
  MapControlZoomEmits,
  MapControlZoomSlots,
  MapControlZoomPropsBasic,
  MapControlZoomConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapControlZoomConstructors> = {
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => this.props
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    }
  }

  /**
   * Constructor for MapControlZoom.
   * Eagerly resolves `MapContextInclude` synchronously during setup so `inject` binds to ancestor `Map`.
   *
   * Конструктор для MapControlZoom.
   * Синхронно инициализирует `MapContextInclude` во время setup для привязки `inject` к родительскому `Map`.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapControlZoomPropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapControlZoomComponents, MapControlZoomPropsBasic>,
    slots?: MapControlZoomSlots,
    emits?: ConstrEmit<MapControlZoomEmits>,
    constructors?: Partial<MapControlZoomConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
  }

  /**
   * ARIA attributes for the zoom control group.
   *
   * ARIA-атрибуты для группы кнопок масштабирования.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.i('text').mapControls),
      ...AriaStaticInclude.disabled(this.isDisabled())
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Public exposed imperative API.
   *
   * Публичный экспортируемый императивный API.
   * @returns exposed API / экспортируемый API
   */
  get expose(): MapControlZoomExpose {
    return {
      zoomIn: this.onZoomIn,
      zoomOut: this.onZoomOut
    }
  }

  /**
   * Bindings for the optional zoom level readout element.
   *
   * Привязки для опционального индикатора уровня масштаба.
   * @returns level element bindings / привязки элемента индикатора масштаба
   */
  get levelBinds(): ConstrBind {
    return {
      ...AriaStaticInclude.live('polite'),
      ...AriaStaticInclude.atomic(true)
    }
  }

  /**
   * Configured zoom step.
   *
   * Настроенный шаг изменения масштаба.
   * @returns positive zoom step / положительный шаг масштаба
   */
  get step(): number {
    const step = Number(this.props.step ?? 1)

    return Number.isFinite(step) && step > 0 ? step : 1
  }

  /**
   * Current resolved numeric zoom level.
   *
   * Текущий определённый числовой уровень масштаба.
   * @returns zoom level / уровень масштаба
   */
  get zoom(): number {
    return this.i('context').getZoom()
  }

  /**
   * Bindings for the zoom-in button.
   *
   * Привязки для кнопки увеличения масштаба.
   * @returns button bindings / привязки кнопки
   */
  get zoomInButtonBinds(): ConstrBind {
    return {
      ...AriaStaticInclude.label(this.i('text').zoomIn),
      type: 'button',
      icon: this.props.iconZoomIn,
      disabled: this.isZoomInDisabled(),
      onClick: this.onZoomIn
    }
  }

  /**
   * Bindings for the zoom-out button.
   *
   * Привязки для кнопки уменьшения масштаба.
   * @returns button bindings / привязки кнопки
   */
  get zoomOutButtonBinds(): ConstrBind {
    return {
      ...AriaStaticInclude.label(this.i('text').zoomOut),
      type: 'button',
      icon: this.props.iconZoomOut,
      disabled: this.isZoomOutDisabled(),
      onClick: this.onZoomOut
    }
  }

  /**
   * Checks whether the whole zoom control is disabled.
   *
   * Проверяет, отключён ли весь контрол масштабирования.
   * @returns true if disabled / true, если отключён
   */
  isDisabled(): boolean {
    return this.i('context').isDisabled()
  }

  /**
   * Checks whether zoom-in action is disabled (disabled or at `maxZoom`).
   *
   * Проверяет, отключено ли увеличение масштаба (отключено или достигнут `maxZoom`).
   * @returns true if zoom in is disabled / true, если увеличение недоступно
   */
  isZoomInDisabled(): boolean {
    const context = this.i('context')

    return context.isDisabled() || context.getZoom() >= context.getMaxZoom()
  }

  /**
   * Checks whether zoom-out action is disabled (disabled or at `minZoom`).
   *
   * Проверяет, отключено ли уменьшение масштаба (отключено или достигнут `minZoom`).
   * @returns true if zoom out is disabled / true, если уменьшение недоступно
   */
  isZoomOutDisabled(): boolean {
    const context = this.i('context')

    return context.isDisabled() || context.getZoom() <= context.getMinZoom()
  }

  /**
   * Executes zoom-in action on parent context and emits `zoomIn`.
   *
   * Выполняет увеличение масштаба в родительском контексте и эмитирует `zoomIn`.
   */
  readonly onZoomIn = (): void => {
    if (this.isZoomInDisabled()) {
      return
    }

    const context = this.i('context')
    const step = this.step
    const nextZoom = Math.min(context.getMaxZoom(), context.getZoom() + step)

    context.zoomIn(step)
    this.emits?.('zoomIn', nextZoom)
  }

  /**
   * Executes zoom-out action on parent context and emits `zoomOut`.
   *
   * Выполняет уменьшение масштаба в родительском контексте и эмитирует `zoomOut`.
   */
  readonly onZoomOut = (): void => {
    if (this.isZoomOutDisabled()) {
      return
    }

    const context = this.i('context')
    const step = this.step
    const nextZoom = Math.max(context.getMinZoom(), context.getZoom() - step)

    context.zoomOut(step)
    this.emits?.('zoomOut', nextZoom)
  }
}
