import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { MapOverlayPropsInclude } from './basicTypes'
import type { MapOverlayPropsBasic } from './props'
import type { MapOverlayExpose, MapOverlaySlots } from './types'

/**
 * Inclusion adapter for embedding MapOverlay inside parent constructors.
 *
 * Адаптер включения для встраивания MapOverlay внутрь родительских конструкторов.
 */
export class MapOverlayInclude extends ComponentIncludeAbstract<
  MapOverlayPropsInclude,
  MapOverlayPropsBasic,
  MapOverlayExpose,
  MapOverlaySlots
> {
  /** Whether to initialize element ref / Инициализировать ли ссылку на элемент */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected override readonly name: string = 'mapOverlay'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected override readonly propsAttrsName = 'mapOverlayAttrs'

  /**
   * Constructor for MapOverlayInclude.
   *
   * Конструктор для MapOverlayInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<MapOverlayPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, MapOverlayPropsInclude>,
    extra?: ComponentIncludeExtra<MapOverlayPropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether MapOverlay component is registered.
   *
   * Проверяет, зарегистрирован ли компонент MapOverlay.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
