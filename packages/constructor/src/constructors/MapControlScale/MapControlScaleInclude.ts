import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapControlScalePropsInclude } from './basicTypes'
import type { MapControlScalePropsBasic } from './props'
import type { MapControlScaleExpose, MapControlScaleSlots } from './types'

/**
 * Inclusion adapter for embedding MapControlScale inside parent constructors.
 *
 * Адаптер включения для встраивания MapControlScale внутрь родительских конструкторов.
 */
export class MapControlScaleInclude extends ComponentIncludeAbstract<
  MapControlScalePropsInclude,
  MapControlScalePropsBasic,
  MapControlScaleExpose,
  MapControlScaleSlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected override readonly name: string = 'mapControlScale'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected override readonly propsAttrsName = 'mapControlScaleAttrs'

  /**
   * Constructor for MapControlScaleInclude.
   *
   * Конструктор для MapControlScaleInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapControlScalePropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapControlScalePropsInclude>,
    extra?: ComponentIncludeExtra<MapControlScalePropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapControlScale component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapControlScale.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
