import type { ConstrBind, DesignName } from '@dxtmisha/functional'

import { WidgetGridLayout } from './WidgetGridLayout'
import type { WidgetGridEdit } from './WidgetGridEdit'
import type { WidgetGridItems } from './WidgetGridItems'

import type { WidgetPropsBasic } from '../Widget'
import type { WidgetGridDragStyle, WidgetGridRenderItem } from './basicTypes'
import type { WidgetGridProps } from './props'

/**
 * Attributes of the widgets rendered by the grid and of the placeholder of the dragged widget.
 *
 * Атрибуты виджетов, отрисовываемых сеткой, и заполнителя перетаскиваемого виджета.
 */
export class WidgetGridWidget {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param naming component naming helper / помощник именования компонента
   * @param edit getter returning the editing session / функция, возвращающая сессию редактирования
   * @param items getter returning the list helper / функция, возвращающая помощника списка
   * @param hintId identifier of the keyboard hint / идентификатор подсказки по клавиатуре
   * @param resizeHintId identifier of the hint of the resize handle / идентификатор подсказки маркера изменения размера
   */
  constructor(
    protected readonly props: Readonly<WidgetGridProps>,
    protected readonly naming: DesignName,
    protected readonly edit: () => WidgetGridEdit,
    protected readonly items: () => WidgetGridItems,
    protected readonly hintId: string,
    protected readonly resizeHintId: string
  ) {
  }

  /**
   * Returns the attributes of one widget.
   *
   * Возвращает атрибуты одного виджета.
   * @param renderItem widget prepared for rendering / виджет, подготовленный к рендерингу
   * @returns attributes of the widget component / атрибуты компонента виджета
   */
  getBinds(renderItem: WidgetGridRenderItem): ConstrBind<WidgetPropsBasic> {
    const { item, placement, adaptive } = renderItem
    const edit = this.edit()
    const isEditable = edit.isEditable() && !item.static
    const drag = edit.drag.value?.value === item.value ? edit.drag.value : undefined
    const name = this.naming.getSubClass('widget')

    return {
      ...placement,
      key: item.value,
      value: item.value,
      adaptive,
      editing: isEditable,
      resizable: isEditable && !item.noResize,
      // Pinned widgets are blocked too. The own handle of dragging lies inside the content
      // Закреплённые виджеты тоже блокируются. Собственная ручка перетаскивания лежит внутри содержимого
      contentInert: edit.isEditable(),
      contentActive: Boolean(item.contentActive || this.props.dragHandle),
      textWidgetResize: this.props.textWidgetResize,
      handleDescribedby: isEditable ? this.resizeHintId : undefined,
      class: {
        [`${name}--picked`]: edit.getPicked()?.value === item.value,
        [`${name}--dragging`]: Boolean(drag),
        [`${name}--noDrag`]: isEditable && Boolean(item.noMove || this.props.dragHandle),
        [`${name}--static`]: edit.isEditable() && Boolean(item.static)
      },
      style: drag ? this.toDragStyle(drag.style) : undefined,
      ...(
        isEditable
          ? {
              'tabindex': 0,
              'role': 'group',
              'aria-label': item.label ?? item.value,
              'aria-describedby': this.hintId
            }
          : {}
      )
    } as ConstrBind<WidgetPropsBasic>
  }

  /**
   * Returns the attributes of the placeholder which shows where the dragged widget will be put.
   *
   * Возвращает атрибуты заполнителя, показывающего, куда будет поставлен перетаскиваемый виджет.
   * @param value identifier of the rendered widget / идентификатор отрисовываемого виджета
   * @returns attributes, or undefined if this widget is not dragged / атрибуты или undefined, если этот виджет не перетаскивается
   */
  getPlaceholder(value: string): ConstrBind | undefined {
    const edit = this.edit()

    if (edit.drag.value?.value !== value) {
      return undefined
    }

    const placement = edit.preview.value?.placements.get(value)
    const width = WidgetGridLayout.toNumber(placement?.width) ?? 1
    const height = WidgetGridLayout.toNumber(placement?.height) ?? 1
    const span = `span min(${width}, var(${this.naming.getStyle('columns-active')}, ${width}))`

    return {
      'key': 'placeholder',
      'class': this.naming.getSubClass('placeholder'),
      'data-placeholder': '',
      'aria-hidden': 'true',
      'style': this.items().isManual()
        ? {
            'grid-column': `${(WidgetGridLayout.toNumber(placement?.x) ?? 0) + 1} / ${span}`,
            'grid-row': `${(WidgetGridLayout.toNumber(placement?.y) ?? 0) + 1} / span ${height}`
          }
        : {
            'grid-column-end': span,
            'grid-row-end': `span ${height}`
          }
    }
  }

  /**
   * Converts the position of the dragged widget into styles.
   *
   * Преобразует положение перетаскиваемого виджета в стили.
   * @param style position in pixels / положение в пикселях
   * @returns styles / стили
   */
  protected toDragStyle(style: WidgetGridDragStyle): Record<string, string> {
    return {
      left: `${style.left}px`,
      top: `${style.top}px`,
      width: `${style.width}px`,
      height: `${style.height}px`
    }
  }
}
