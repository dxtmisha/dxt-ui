import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartPropsInclude } from './basicTypes'
import type { ChartPropsBasic } from './props'
import type { ChartExpose, ChartSlots } from './types'

/**
 * Inclusion adapter for embedding the master Chart constructor inside parent constructors.
 *
 * Адаптер включения для встраивания главного конструктора Chart внутрь родительских конструкторов.
 */
export class ChartInclude extends ComponentIncludeAbstract<
  ChartPropsInclude,
  ChartPropsBasic,
  ChartExpose,
  ChartSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chart'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartAttrs'

  /**
   * Constructor for ChartInclude.
   *
   * Конструктор для ChartInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartPropsInclude>,
    extra?: ComponentIncludeExtra<ChartPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether Chart component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент Chart и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
