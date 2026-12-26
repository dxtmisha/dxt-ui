// ai-none

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CarouselPropsInclude } from './basicTypes'
import type { CarouselProps } from './props'
import type { CarouselExpose, CarouselSlots } from './types'

/**
 * CarouselInclude manages embedding and rendering Carousel within parent components.
 *
 * Класс CarouselInclude управляет встраиванием и рендерингом Carousel внутри родительских компонентов.
 *
 * @template Props input parameters / входные параметры
 * @template PropsExtra additional parameters / дополнительные параметры
 */
export class CarouselInclude<
  Props extends CarouselPropsInclude = CarouselPropsInclude,
  PropsExtra extends CarouselProps = CarouselProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CarouselExpose,
    CarouselSlots
  > {
  /**
   * Checks whether carousel configuration is provided via properties or extra bindings.
   *
   * Проверяет, задана ли конфигурация карусели через свойства или дополнительные привязки.
   * @param props input properties / входные свойства
   * @param extra optional extra attributes / необязательные дополнительные атрибуты
   * @returns true if carousel should be rendered / true, если карусель должна отображаться
   */
  static is(
    props?: Readonly<CarouselPropsInclude>,
    extra?: unknown
  ): boolean {
    return Boolean(props?.carouselAttrs || extra)
  }

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'carousel'
  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'carouselAttrs'

  /**
   * Checks whether the carousel component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент карусели.
   * @returns true if carousel should be displayed / true, если карусель должна отображаться
   */
  override get is(): boolean {
    return CarouselInclude.is(this.getProps(), this.getExtra())
  }
}
