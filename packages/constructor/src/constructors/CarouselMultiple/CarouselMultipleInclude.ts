// ai-none

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CarouselMultiplePropsInclude } from './basicTypes'
import type { CarouselMultipleProps } from './props'
import type { CarouselMultipleExpose, CarouselMultipleSlots } from './types'

/**
 * CarouselMultipleInclude manages embedding and rendering CarouselMultiple within parent components.
 *
 * Класс CarouselMultipleInclude управляет встраиванием и рендерингом CarouselMultiple внутри родительских компонентов.
 *
 * @template Props input parameters / входные параметры
 * @template PropsExtra additional parameters / дополнительные параметры
 */
export class CarouselMultipleInclude<
  Props extends CarouselMultiplePropsInclude = CarouselMultiplePropsInclude,
  PropsExtra extends CarouselMultipleProps = CarouselMultipleProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CarouselMultipleExpose,
    CarouselMultipleSlots
  > {
  /**
   * Checks whether carouselMultiple configuration is provided via properties or extra bindings.
   *
   * Проверяет, задана ли конфигурация carouselMultiple через свойства или дополнительные привязки.
   * @param props input properties / входные свойства
   * @param extra optional extra attributes / необязательные дополнительные атрибуты
   * @returns true if carouselMultiple should be rendered / true, если carouselMultiple должна отображаться
   */
  static is(
    props?: Readonly<CarouselMultiplePropsInclude>,
    extra?: unknown
  ): boolean {
    return Boolean(props?.carouselMultipleAttrs || extra)
  }

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'carouselMultiple'
  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'carouselMultipleAttrs'

  /**
   * Checks whether the carouselMultiple component should be displayed.
   *
   * Проверяет, нужно ли отображать компонент carouselMultiple.
   * @returns true if carouselMultiple should be displayed / true, если carouselMultiple должна отображаться
   */
  override get is(): boolean {
    return CarouselMultipleInclude.is(this.getProps(), this.getExtra())
  }
}
