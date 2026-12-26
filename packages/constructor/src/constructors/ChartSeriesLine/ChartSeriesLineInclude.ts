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

import type { ChartSeriesLinePropsInclude } from './basicTypes'
import type { ChartSeriesLinePropsBasic } from './props'
import type { ChartSeriesLineExpose, ChartSeriesLineSlots } from './types'

/**
 * Inclusion adapter for embedding ChartSeriesLine inside parent constructors.
 *
 * Адаптер включения для встраивания ChartSeriesLine внутрь родительских конструкторов.
 */
export class ChartSeriesLineInclude extends ComponentIncludeAbstract<
  ChartSeriesLinePropsInclude,
  ChartSeriesLinePropsBasic,
  ChartSeriesLineExpose,
  ChartSeriesLineSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartSeriesLine'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartSeriesLineAttrs'

  /**
   * Constructor for ChartSeriesLineInclude.
   *
   * Конструктор для ChartSeriesLineInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartSeriesLinePropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartSeriesLinePropsInclude>,
    extra?: ComponentIncludeExtra<ChartSeriesLinePropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartSeriesLine component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartSeriesLine и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }

  /**
   * Renders a single line series item from normalized series coordinates.
   *
   * Рендерит одну линейную серию из нормализованных данных серии.
   * @param entry enriched series descriptor / описание серии с координатами
   * @param baseAttrs shared item attributes / общие атрибуты элементов
   * @param defaults default visibility options / настройки отображения по умолчанию
   * @returns rendered VNode or undefined / отрендеренный VNode или undefined
   */
  renderItem(
    entry: ChartSeriesCoordinates,
    baseAttrs?: ConstrItem,
    defaults?: Partial<ChartSeriesLinePropsBasic>
  ): VNode | undefined {
    if (!this.components || !this.is) {
      return undefined
    }

    const props = this.getProps()

    return this.components.renderOne(
      this.name,
      mergeProps(
        baseAttrs ?? {},
        props.chartSeriesLineAttrs ?? {},
        entry.attrs ?? {},
        {
          name: entry.name,
          label: entry.label,
          palette: entry.palette,
          direction: entry.direction,
          ...(entry.paletteGradient ? { paletteGradient: entry.paletteGradient } : {}),
          labelVisibility: entry.attrs?.labelVisibility ?? defaults?.labelVisibility,
          pointVisibility: entry.attrs?.pointVisibility ?? defaults?.pointVisibility
        }
      ),
      undefined,
      entry.name
    )
  }
}
