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

import type { ChartSeriesWaterfallPropsInclude } from './basicTypes'
import type { ChartSeriesWaterfallPropsBasic } from './props'
import type { ChartSeriesWaterfallExpose, ChartSeriesWaterfallSlots } from './types'

/**
 * Inclusion adapter for embedding ChartSeriesWaterfall inside parent constructors.
 *
 * Адаптер включения для встраивания ChartSeriesWaterfall внутрь родительских конструкторов.
 */
export class ChartSeriesWaterfallInclude extends ComponentIncludeAbstract<
  ChartSeriesWaterfallPropsInclude,
  ChartSeriesWaterfallPropsBasic,
  ChartSeriesWaterfallExpose,
  ChartSeriesWaterfallSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartSeriesWaterfall'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartSeriesWaterfallAttrs'

  /**
   * Constructor for ChartSeriesWaterfallInclude.
   *
   * Конструктор для ChartSeriesWaterfallInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartSeriesWaterfallPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartSeriesWaterfallPropsInclude>,
    extra?: ComponentIncludeExtra<ChartSeriesWaterfallPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartSeriesWaterfall component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartSeriesWaterfall и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }

  /**
   * Renders a single waterfall series item from normalized series coordinates.
   *
   * Рендерит одну серию waterfall из нормализованных данных серии.
   * @param entry enriched series descriptor / описание серии с координатами
   * @param baseAttrs shared item attributes / общие атрибуты элементов
   * @param defaults default visibility options / настройки отображения по умолчанию
   * @returns rendered VNode or undefined / отрендеренный VNode или undefined
   */
  renderItem(
    entry: ChartSeriesCoordinates,
    baseAttrs?: ConstrItem,
    defaults?: Partial<ChartSeriesWaterfallPropsBasic>
  ): VNode | undefined {
    if (!this.components || !this.is) {
      return undefined
    }

    const props = this.getProps()

    return this.components.renderOne(
      this.name,
      mergeProps(
        baseAttrs ?? {},
        props.chartSeriesWaterfallAttrs ?? {},
        entry.attrs ?? {},
        {
          name: entry.name,
          label: entry.label,
          palette: entry.palette,
          direction: entry.direction,
          labelVisibility: entry.attrs?.labelVisibility ?? defaults?.labelVisibility
        }
      ),
      undefined,
      entry.name
    )
  }
}
