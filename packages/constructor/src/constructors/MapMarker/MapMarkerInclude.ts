import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapMarkerPropsInclude } from './basicTypes'
import type { MapMarkerPropsBasic } from './props'
import type { MapMarkerExpose, MapMarkerSlots } from './types'

/**
 * Inclusion adapter for embedding MapMarker inside parent constructors.
 *
 * Адаптер включения для встраивания MapMarker внутрь родительских конструкторов.
 */
export class MapMarkerInclude extends ComponentIncludeAbstract<
  MapMarkerPropsInclude,
  MapMarkerPropsBasic,
  MapMarkerExpose,
  MapMarkerSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected override readonly name: string = 'mapMarker'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected override readonly propsAttrsName = 'mapMarkerAttrs'

  /**
   * Constructor for MapMarkerInclude.
   *
   * Конструктор для MapMarkerInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapMarkerPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapMarkerPropsInclude>,
    extra?: ComponentIncludeExtra<MapMarkerPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapMarker component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapMarker.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
