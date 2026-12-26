import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartAxisPropsInclude } from './basicTypes'
import type { ChartAxisPropsBasic } from './props'
import type { ChartAxisExpose, ChartAxisSlots } from './types'

/**
 * Inclusion adapter for embedding ChartAxis inside parent constructors.
 *
 * Адаптер включения для встраивания ChartAxis внутрь родительских конструкторов.
 */
export class ChartAxisInclude extends ComponentIncludeAbstract<
  ChartAxisPropsInclude,
  ChartAxisPropsBasic,
  ChartAxisExpose,
  ChartAxisSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartAxis'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartAxisAttrs'

  /**
   * Constructor for ChartAxisInclude.
   *
   * Конструктор для ChartAxisInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartAxisPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartAxisPropsInclude>,
    extra?: ComponentIncludeExtra<ChartAxisPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartAxis component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartAxis и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
