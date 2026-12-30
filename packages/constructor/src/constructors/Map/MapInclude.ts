import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapPropsInclude } from './basicTypes'
import type { MapPropsBasic } from './props'
import type { MapExpose, MapSlots } from './types'

/**
 * Inclusion adapter for embedding Map inside parent constructors.
 *
 * Адаптер включения для встраивания Map внутрь родительских конструкторов.
 */
export class MapInclude extends ComponentIncludeAbstract<
  MapPropsInclude,
  MapPropsBasic,
  MapExpose,
  MapSlots
> {
  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'map'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'mapAttrs'

  /**
   * Constructor for MapInclude.
   *
   * Конструктор для MapInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapPropsInclude>,
    extra?: ComponentIncludeExtra<MapPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether Map component is registered.
   *
   * Проверяет, зарегистрирован ли компонент Map.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
