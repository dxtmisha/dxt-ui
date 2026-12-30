import type { Ref } from 'vue'
import {
  computedByLanguage,
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type ConstrStyles,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { MapScaleMath } from '../../classes/Map/MapScaleMath'
import { TextInclude } from '../../classes/TextInclude'

import type { AriaList } from '../../types/ariaTypes'
import type { MapScaleBarResult } from '../../types/mapTypes'
import type { MapControlScalePropsBasic } from './props'
import type {
  MapControlScaleComponents,
  MapControlScaleEmits,
  MapControlScaleExpose,
  MapControlScaleSlots
} from './types'

/** Default maximum scale bar width in pixels / Максимальная ширина линейки масштаба по умолчанию в пикселях */
const DEFAULT_MAX_WIDTH = 100

/**
 * MapControlScale dependency constructors type.
 *
 * Тип конструкторов зависимостей MapControlScale.
 */
export type MapControlScaleConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Logic orchestrator for the live geodesic map scale bar (`MapControlScale`).
 *
 * Оркестратор логики живой геодезической линейки масштаба карты (`MapControlScale`).
 */
export class MapControlScale extends DesignLogicAbstract<
  HTMLDivElement,
  MapControlScaleComponents,
  MapControlScaleEmits,
  MapControlScaleSlots,
  MapControlScalePropsBasic,
  MapControlScaleConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapControlScaleConstructors> = {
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
   * Constructor for MapControlScale.
   *
   * Конструктор для MapControlScale.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapControlScalePropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapControlScaleComponents, MapControlScalePropsBasic>,
    slots?: MapControlScaleSlots,
    emits?: ConstrEmit<MapControlScaleEmits>,
    constructors?: Partial<MapControlScaleConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
  }

  /** Reactive locale-aware geodesic scale bar calculation / Реактивный локализованный расчёт геодезической линейки масштаба */
  readonly scale = computedByLanguage<MapScaleBarResult, MapScaleBarResult>(
    () => {
      const context = this.i('context')

      return MapScaleMath.calculate(
        context.getLatitude(),
        context.getZoom(),
        this.props.maxWidth ?? DEFAULT_MAX_WIDTH,
        this.props.unit ?? 'metric'
      )
    },
    () => MapScaleMath.calculate(0, 12, DEFAULT_MAX_WIDTH, 'metric')
  )

  /**
   * ARIA attributes for the scale bar indicator.
   *
   * ARIA-атрибуты для индикатора линейки масштаба.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('status'),
      ...AriaStaticInclude.live('polite'),
      ...AriaStaticInclude.atomic(true),
      ...AriaStaticInclude.label(this.i('text').mapScale)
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
  get expose(): MapControlScaleExpose {
    return {
      getScale: () => this.scale.value
    }
  }

  /**
   * Dynamic CSS variable styles exposing the computed scale bar pixel width.
   *
   * Динамические CSS-переменные, задающие вычисленную ширину линейки масштаба в пикселях.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    return {
      [`--${this.naming.getName()}-sys-scale-width`]: `${this.scale.value.widthPixels}px`
    }
  }
}
