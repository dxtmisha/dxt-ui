import type { VNode } from 'vue'
import type {
  ConstrBind,
  RawSlots
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { WidgetPropsInclude } from './basicTypes'
import type { WidgetPropsBasic } from './props'
import type { WidgetExpose, WidgetSlots } from './types'

/**
 * WidgetInclude renders Widget components inside parent containers (such as WidgetGrid).
 *
 * Класс WidgetInclude рендерит компоненты Widget внутри родительских контейнеров (например, WidgetGrid).
 */
export class WidgetInclude<
  Props extends WidgetPropsInclude = WidgetPropsInclude,
  PropsExtra extends WidgetPropsBasic = WidgetPropsBasic
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    WidgetExpose,
    WidgetSlots
  > {
  /** Prevents binding all rendered widgets to a single shared element ref / Предотвращает привязку всех виджетов к одному общему ref */
  protected override readonly hasInitElement: boolean = false
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'widget'
  /** Name of the property containing shared widget attributes / Название свойства с общими атрибутами виджетов */
  protected override readonly propsAttrsName = 'widgetAttrs'

  /**
   * Renders one widget.
   *
   * Рендерит один виджет.
   * @param slotsChildren child slots / слоты дочерних элементов
   * @param attrs attributes of the widget, including the key / атрибуты виджета, включая ключ
   * @param isShow function returning visibility state / функция, возвращающая состояние видимости
   * @param index identifier of the widget / идентификатор виджета
   * @returns rendered virtual node list / отрендеренный список виртуальных узлов
   */
  protected override initRender(
    slotsChildren?: WidgetSlots,
    attrs?: Partial<ConstrBind<PropsExtra>>,
    isShow: () => boolean = () => this.is,
    index?: string
  ): VNode[] {
    if (!this.components || !isShow()) {
      return []
    }

    return this.components.render(
      this.name,
      this.getAttrs(attrs),
      slotsChildren as RawSlots,
      index
    )
  }
}
