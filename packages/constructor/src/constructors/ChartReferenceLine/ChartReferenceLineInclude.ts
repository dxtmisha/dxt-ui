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

import type { ChartReferenceLinePropsInclude } from './basicTypes'
import type { ChartReferenceLinePropsBasic } from './props'
import type { ChartReferenceLineExpose, ChartReferenceLineSlots } from './types'

/**
 * Inclusion adapter for embedding ChartReferenceLine inside parent constructors.
 *
 * Адаптер включения для встраивания ChartReferenceLine внутрь родительских конструкторов.
 */
export class ChartReferenceLineInclude extends ComponentIncludeAbstract<
  ChartReferenceLinePropsInclude,
  ChartReferenceLinePropsBasic,
  ChartReferenceLineExpose,
  ChartReferenceLineSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartReferenceLine'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartReferenceLineAttrs'

  /**
   * Constructor for ChartReferenceLineInclude.
   *
   * Конструктор для ChartReferenceLineInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartReferenceLinePropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartReferenceLinePropsInclude>,
    extra?: ComponentIncludeExtra<ChartReferenceLinePropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartReferenceLine component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartReferenceLine и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }

  /**
   * Renders a single guideline series item from normalized series coordinates.
   *
   * Рендерит одну серию направляющих из нормализованных данных серии.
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
        props.chartReferenceLineAttrs ?? {},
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
