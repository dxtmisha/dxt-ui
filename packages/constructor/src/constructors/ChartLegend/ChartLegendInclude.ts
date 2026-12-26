import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartLegendPropsInclude } from './basicTypes'
import type { ChartLegendPropsBasic } from './props'
import type { ChartLegendExpose, ChartLegendSlots } from './types'

/**
 * Inclusion adapter for embedding ChartLegend inside parent constructors.
 *
 * Адаптер включения для встраивания ChartLegend внутрь родительских конструкторов.
 */
export class ChartLegendInclude extends ComponentIncludeAbstract<
  ChartLegendPropsInclude,
  ChartLegendPropsBasic,
  ChartLegendExpose,
  ChartLegendSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartLegend'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartLegendAttrs'

  /**
   * Constructor for ChartLegendInclude.
   *
   * Конструктор для ChartLegendInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartLegendPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartLegendPropsInclude>,
    extra?: ComponentIncludeExtra<ChartLegendPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartLegend component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartLegend и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
