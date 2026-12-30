import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapControlSearchPropsInclude } from './basicTypes'
import type { MapControlSearchPropsBasic } from './props'
import type { MapControlSearchExpose, MapControlSearchSlots } from './types'

/**
 * Inclusion adapter for embedding MapControlSearch inside parent constructors.
 *
 * Адаптер включения для встраивания MapControlSearch внутрь родительских конструкторов.
 */
export class MapControlSearchInclude extends ComponentIncludeAbstract<
  MapControlSearchPropsInclude,
  MapControlSearchPropsBasic,
  MapControlSearchExpose,
  MapControlSearchSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'mapControlSearch'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'mapControlSearchAttrs'

  /**
   * Constructor for MapControlSearchInclude.
   *
   * Конструктор для MapControlSearchInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapControlSearchPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapControlSearchPropsInclude>,
    extra?: ComponentIncludeExtra<MapControlSearchPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapControlSearch component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapControlSearch.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
