import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapControlMapTypePropsInclude } from './basicTypes'
import type { MapControlMapTypePropsBasic } from './props'
import type { MapControlMapTypeExpose, MapControlMapTypeSlots } from './types'

/**
 * Inclusion adapter for embedding MapControlMapType inside parent constructors.
 *
 * Адаптер включения для встраивания MapControlMapType внутрь родительских конструкторов.
 */
export class MapControlMapTypeInclude extends ComponentIncludeAbstract<
  MapControlMapTypePropsInclude,
  MapControlMapTypePropsBasic,
  MapControlMapTypeExpose,
  MapControlMapTypeSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected override readonly name: string = 'mapControlMapType'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected override readonly propsAttrsName = 'mapControlMapTypeAttrs'

  /**
   * Constructor for MapControlMapTypeInclude.
   *
   * Конструктор для MapControlMapTypeInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapControlMapTypePropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapControlMapTypePropsInclude>,
    extra?: ComponentIncludeExtra<MapControlMapTypePropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapControlMapType component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapControlMapType.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
