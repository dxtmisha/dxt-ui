import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapControlZoomPropsInclude } from './basicTypes'
import type { MapControlZoomPropsBasic } from './props'
import type { MapControlZoomExpose, MapControlZoomSlots } from './types'

/**
 * Inclusion adapter for embedding MapControlZoom inside parent constructors.
 *
 * Адаптер включения для встраивания MapControlZoom внутрь родительских конструкторов.
 */
export class MapControlZoomInclude extends ComponentIncludeAbstract<
  MapControlZoomPropsInclude,
  MapControlZoomPropsBasic,
  MapControlZoomExpose,
  MapControlZoomSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'mapControlZoom'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'mapControlZoomAttrs'

  /**
   * Constructor for MapControlZoomInclude.
   *
   * Конструктор для MapControlZoomInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapControlZoomPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapControlZoomPropsInclude>,
    extra?: ComponentIncludeExtra<MapControlZoomPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapControlZoom component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapControlZoom.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
