import {
  type ConstrComponent,
  type DesignComponents,
  type DesignName
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type { InputPlacePropsInclude } from './basicTypes'
import type { InputPlacePropsBasic } from './props'
import type { InputPlaceExpose, InputPlaceSlots } from './types'

/**
 * Inclusion adapter for embedding InputPlace inside parent constructors.
 *
 * Адаптер включения для встраивания InputPlace внутрь родительских конструкторов.
 */
export class InputPlaceInclude extends ComponentIncludeAbstract<
  InputPlacePropsInclude,
  InputPlacePropsBasic,
  InputPlaceExpose,
  InputPlaceSlots
> {
  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected readonly name: string = 'inputPlace'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected readonly propsAttrsName = 'inputPlaceAttrs'

  /**
   * Constructor for InputPlaceInclude.
   *
   * Конструктор для InputPlaceInclude.
   * @param props input properties / входные свойства
   * @param naming component naming helper / помощник именования компонента
   * @param components design components registry / реестр дизайн-компонентов
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index unique key suffix / уникальный суффикс ключа
   */
  constructor(
    props: ComponentIncludeProps<InputPlacePropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ConstrComponent, InputPlacePropsInclude>,
    extra?: ComponentIncludeExtra<InputPlacePropsBasic>,
    index?: string
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether InputPlace component is registered and ready to render.
   *
   * Проверяет, зарегистрирован ли компонент InputPlace для рендеринга.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
