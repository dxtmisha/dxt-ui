import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { ChartBarSimplePropsInclude } from './basicTypes'
import type { ChartBarSimplePropsBasic } from './props'
import type { ChartBarSimpleExpose, ChartBarSimpleSlots } from './types'

/**
 * Inclusion adapter for embedding ChartBarSimple inside parent constructors.
 *
 * Адаптер включения для встраивания ChartBarSimple внутрь родительских конструкторов.
 */
export class ChartBarSimpleInclude extends ComponentIncludeAbstract<
  ChartBarSimplePropsInclude,
  ChartBarSimplePropsBasic,
  ChartBarSimpleExpose,
  ChartBarSimpleSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'chartBarSimple'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'chartBarSimpleAttrs'

  /**
   * Constructor for ChartBarSimpleInclude.
   *
   * Конструктор для ChartBarSimpleInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<ChartBarSimplePropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, ChartBarSimplePropsInclude>,
    extra?: ComponentIncludeExtra<ChartBarSimplePropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether ChartBarSimple component is registered and can be rendered.
   *
   * Проверяет, зарегистрирован ли компонент ChartBarSimple и готов ли к рендерингу.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
