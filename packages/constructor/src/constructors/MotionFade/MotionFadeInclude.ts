// ai-none

import {
  type ConstrBind,
  type DesignComponents,
  type DesignName,
  executeFunctionRef,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'

import type {
  MotionFadeComponentInclude,
  MotionFadePropsInclude,
  MotionFadeSelectedValue
} from './basicTypes'
import type { MotionFadeExpose, MotionFadeSlots } from './types'
import type { MotionFadeProps } from './props'

/**
 * Inclusion class for rendering MotionFade inside other components.
 *
 * Класс-включение для рендеринга MotionFade внутри других компонентов.
 * @template Props parent properties / свойства родительского компонента
 * @template PropsExtra extra MotionFade properties / дополнительные свойства MotionFade
 */
export class MotionFadeInclude<
  Props extends MotionFadePropsInclude = MotionFadePropsInclude,
  PropsExtra extends MotionFadeProps = MotionFadeProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    MotionFadeExpose,
    MotionFadeSlots
  > {
  /** Component sub-name / Дополнительное имя компонента */
  protected readonly name = 'motionFade'
  /** Property name containing raw attributes / Имя свойства, содержащего сырые атрибуты */
  protected readonly propsAttrsName = 'motionFadeAttrs'

  /**
   * Constructor
   *
   * Конструктор
   * @param props parent properties / свойства родительского компонента
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param extra extra attributes / дополнительные атрибуты
   * @param index render index / индекс рендера
   * @param selected selected slide controlled by the parent / выбранный слайд, управляемый родителем
   */
  constructor(
    props: ComponentIncludeProps<Props>,
    naming: DesignName,
    components?: DesignComponents<MotionFadeComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly selected?: RefOrNormalOrFunction<MotionFadeSelectedValue>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Adds the slide selected by the parent, it takes priority over the attributes.
   *
   * Добавляет выбранный родителем слайд, он имеет приоритет над атрибутами.
   * @param attrs additional attributes / дополнительные атрибуты
   * @returns component attributes / атрибуты компонента
   */
  protected override getAttrs(
    attrs?: Partial<ConstrBind<PropsExtra>>
  ): Partial<ConstrBind<PropsExtra>> {
    const baseAttrs = super.getAttrs(attrs)
    const selected = executeFunctionRef(this.selected)

    if (selected !== undefined) {
      return {
        ...baseAttrs,
        selected
      }
    }

    return baseAttrs
  }
}
