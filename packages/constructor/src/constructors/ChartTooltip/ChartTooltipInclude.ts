import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartTooltipPropsInclude } from './basicTypes'
import type { ChartTooltipPropsBasic } from './props'
import type { ChartTooltipExpose, ChartTooltipSlots } from './types'

/**
 * Inclusion adapter for embedding ChartTooltip inside parent constructors.
 *
 * Адаптер включения для встраивания ChartTooltip внутрь родительских конструкторов.
 */
export class ChartTooltipInclude extends ComponentIncludeAbstract<
  ChartTooltipPropsInclude,
  ChartTooltipPropsBasic,
  ChartTooltipExpose,
  ChartTooltipSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartTooltip'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartTooltipAttrs'

  /**
   * Constructor for ChartTooltipInclude.
   *
   * Конструктор для ChartTooltipInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartTooltipPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartTooltipPropsInclude>,
    extra?: ComponentIncludeExtra<ChartTooltipPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartTooltip component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartTooltip и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
