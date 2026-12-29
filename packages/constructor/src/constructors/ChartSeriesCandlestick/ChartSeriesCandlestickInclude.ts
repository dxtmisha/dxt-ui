import { mergeProps, type VNode } from 'vue'
import {
  type ConstrComponent,
  type ConstrItem,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ChartSeriesCoordinates } from '../../types/chartTypes'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartSeriesCandlestickPropsInclude } from './basicTypes'
import type { ChartSeriesCandlestickPropsBasic } from './props'
import type { ChartSeriesCandlestickExpose, ChartSeriesCandlestickSlots } from './types'

/**
 * Inclusion adapter for embedding ChartSeriesCandlestick inside parent constructors.
 *
 * Адаптер включения для встраивания ChartSeriesCandlestick внутрь родительских конструкторов.
 */
export class ChartSeriesCandlestickInclude extends ComponentIncludeAbstract<
  ChartSeriesCandlestickPropsInclude,
  ChartSeriesCandlestickPropsBasic,
  ChartSeriesCandlestickExpose,
  ChartSeriesCandlestickSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartSeriesCandlestick'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartSeriesCandlestickAttrs'

  /**
   * Constructor for ChartSeriesCandlestickInclude.
   *
   * Конструктор для ChartSeriesCandlestickInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartSeriesCandlestickPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartSeriesCandlestickPropsInclude>,
    extra?: ComponentIncludeExtra<ChartSeriesCandlestickPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartSeriesCandlestick component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartSeriesCandlestick и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }

  /**
   * Renders a single candlestick series item from normalized series coordinates.
   *
   * Рендерит одну серию японских свечей из нормализованных данных серии.
   * @param entry enriched series descriptor / описание серии с координатами
   * @param baseAttrs shared item attributes / общие атрибуты элементов
   * @returns rendered VNode or undefined / отрендеренный VNode или undefined
   */
  renderItem(
    entry: ChartSeriesCoordinates,
    baseAttrs?: ConstrItem
  ): VNode | undefined {
    if (!this.components || !this.is) {
      return undefined
    }

    const props = this.getProps()

    return this.components.renderOne(
      this.name,
      mergeProps(
        baseAttrs ?? {},
        props.chartSeriesCandlestickAttrs ?? {},
        entry.attrs ?? {},
        {
          name: entry.name,
          label: entry.label,
          palette: entry.palette,
          direction: entry.direction
        }
      ),
      undefined,
      entry.name
    )
  }
}
