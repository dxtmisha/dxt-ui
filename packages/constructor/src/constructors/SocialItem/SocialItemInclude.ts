// ai-none

import { mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  getObjectNoUndefined,
  isFilled
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { SkeletonPropsInclude } from '../Skeleton'
import type { SocialItemPropsInclude } from './basicTypes'
import type { SocialItemPropsBasic } from './props'
import type { SocialItemExpose, SocialItemSlots } from './types'

/**
 * SocialItemInclude class renders a list of SocialItem components
 * inside parent containers (such as SocialList).
 *
 * Класс SocialItemInclude рендерит список компонентов SocialItem
 * внутри родительских контейнеров (например, SocialList).
 */
export class SocialItemInclude<
  Props extends SocialItemPropsInclude & SkeletonPropsInclude = SocialItemPropsInclude & SkeletonPropsInclude,
  PropsExtra extends SocialItemPropsBasic = SocialItemPropsBasic
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    SocialItemExpose,
    SocialItemSlots
  > {
  /**
   * Checks whether social links are configured in `list`.
   *
   * Проверяет, заданы ли ссылки в `list`.
   * @param props input properties / входные свойства
   * @returns true if list is non-empty / true, если список не пуст
   */
  static is(props?: SocialItemPropsInclude): boolean {
    return isFilled(props?.list)
  }

  /** Prevents binding all rendered items to a single shared element ref / Предотвращает привязку всех элементов к одному общему ref */
  protected override readonly hasInitElement: boolean = false
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'socialItem'
  /** Name of the property containing shared item attributes / Название свойства с общими атрибутами элементов */
  protected override readonly propsAttrsName = 'itemAttrs'

  /**
   * Checks whether items should be displayed.
   *
   * Проверяет, нужно ли отображать элементы.
   * @returns visibility status / статус видимости
   */
  override get is(): boolean {
    return SocialItemInclude.is(this.getProps())
  }

  /**
   * Renders the list of SocialItem VNodes with shared item attributes.
   *
   * Рендерит список VNode компонентов SocialItem с общими атрибутами элементов.
   * @param _slotsChildren unused child slots / неиспользуемые слоты
   * @param attrs optional override attributes / необязательные переопределяющие атрибуты
   * @param isShow function returning visibility state / функция, возвращающая состояние видимости
   * @returns rendered virtual node list / отрендеренный список виртуальных узлов
   */
  protected override initRender(
    _slotsChildren?: SocialItemSlots,
    attrs?: Partial<ConstrBind<PropsExtra>>,
    isShow: () => boolean = () => this.is
  ): VNode[] {
    const listElements: VNode[] = []

    if (!this.components || !isShow()) {
      return listElements
    }

    const props = this.getProps()
    const sharedAttrs = mergeProps(
      getObjectNoUndefined({ isSkeleton: props.isSkeleton, class: this.naming.getSubClass('item') }),
      getObjectNoUndefined(this.getExtra() ?? {}),
      getObjectNoUndefined(this.getPropsAttrs() ?? {}),
      getObjectNoUndefined(attrs ?? {})
    )

    props.list?.forEach((item, index) => {
      this.components?.renderAdd(
        listElements,
        this.name,
        mergeProps(sharedAttrs, getObjectNoUndefined(item)),
        undefined,
        `socialItem-${index}-${item.type ?? ''}`
      )
    })

    return listElements
  }
}
