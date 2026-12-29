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

import type { ChartSeriesLollipopPropsInclude } from './basicTypes'
import type { ChartSeriesLollipopPropsBasic } from './props'
import type { ChartSeriesLollipopExpose, ChartSeriesLollipopSlots } from './types'

/**
 * Inclusion adapter for embedding ChartSeriesLollipop inside parent constructors.
 *
 * Адаптер включения для встраивания ChartSeriesLollipop внутрь родительских конструкторов.
 */
export class ChartSeriesLollipopInclude extends ComponentIncludeAbstract<
  ChartSeriesLollipopPropsInclude,
  ChartSeriesLollipopPropsBasic,
  ChartSeriesLollipopExpose,
  ChartSeriesLollipopSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartSeriesLollipop'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartSeriesLollipopAttrs'

  /**
   * Constructor for ChartSeriesLollipopInclude.
   *
   * Конструктор для ChartSeriesLollipopInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartSeriesLollipopPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartSeriesLollipopPropsInclude>,
    extra?: ComponentIncludeExtra<ChartSeriesLollipopPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartSeriesLollipop component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartSeriesLollipop и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }

  /**
   * Renders a single lollipop series item from normalized series coordinates.
   *
   * Рендерит одну серию lollipop из нормализованных данных серии.
   * @param entry enriched series descriptor / описание серии с координатами
   * @param baseAttrs shared item attributes / общие атрибуты элементов
   * @param defaults default visibility options / настройки отображения по умолчанию
   * @returns rendered VNode or undefined / отрендеренный VNode или undefined
   */
  renderItem(
    entry: ChartSeriesCoordinates,
    baseAttrs?: ConstrItem,
    defaults?: Partial<ChartSeriesLollipopPropsBasic>
  ): VNode | undefined {
    if (!this.components || !this.is) {
      return undefined
    }

    const props = this.getProps()

    return this.components.renderOne(
      this.name,
      mergeProps(
        baseAttrs ?? {},
        props.chartSeriesLollipopAttrs ?? {},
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
