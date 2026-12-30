import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapControlsPropsInclude } from './basicTypes'
import type { MapControlsPropsBasic } from './props'
import type { MapControlsExpose, MapControlsSlots } from './types'

/**
 * Inclusion adapter for embedding MapControls inside parent constructors.
 *
 * Адаптер включения для встраивания MapControls внутрь родительских конструкторов.
 */
export class MapControlsInclude extends ComponentIncludeAbstract<
  MapControlsPropsInclude,
  MapControlsPropsBasic,
  MapControlsExpose,
  MapControlsSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'mapControls'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'mapControlsAttrs'

  /**
   * Constructor for MapControlsInclude.
   *
   * Конструктор для MapControlsInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapControlsPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapControlsPropsInclude>,
    extra?: ComponentIncludeExtra<MapControlsPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapControls component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapControls.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
