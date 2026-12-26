import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartGridPropsInclude } from './basicTypes'
import type { ChartGridPropsBasic } from './props'
import type { ChartGridExpose, ChartGridSlots } from './types'

/**
 * Inclusion adapter for embedding ChartGrid inside parent constructors.
 *
 * Адаптер включения для встраивания ChartGrid внутрь родительских конструкторов.
 */
export class ChartGridInclude extends ComponentIncludeAbstract<
  ChartGridPropsInclude,
  ChartGridPropsBasic,
  ChartGridExpose,
  ChartGridSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartGrid'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartGridAttrs'

  /**
   * Constructor for ChartGridInclude.
   *
   * Конструктор для ChartGridInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartGridPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartGridPropsInclude>,
    extra?: ComponentIncludeExtra<ChartGridPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartGrid component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartGrid и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
