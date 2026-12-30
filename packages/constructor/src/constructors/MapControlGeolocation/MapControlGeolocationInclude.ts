import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapControlGeolocationPropsInclude } from './basicTypes'
import type { MapControlGeolocationPropsBasic } from './props'
import type { MapControlGeolocationExpose, MapControlGeolocationSlots } from './types'

/**
 * Inclusion adapter for embedding MapControlGeolocation inside parent constructors.
 *
 * Адаптер включения для встраивания MapControlGeolocation внутрь родительских конструкторов.
 */
export class MapControlGeolocationInclude extends ComponentIncludeAbstract<
  MapControlGeolocationPropsInclude,
  MapControlGeolocationPropsBasic,
  MapControlGeolocationExpose,
  MapControlGeolocationSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'mapControlGeolocation'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'mapControlGeolocationAttrs'

  /**
   * Constructor for MapControlGeolocationInclude.
   *
   * Конструктор для MapControlGeolocationInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapControlGeolocationPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapControlGeolocationPropsInclude>,
    extra?: ComponentIncludeExtra<MapControlGeolocationPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapControlGeolocation component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapControlGeolocation.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
