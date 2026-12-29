import { getCurrentInstance, useId, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract,
  getElementId
} from '@dxtmisha/functional'

import { TextInclude } from '../../classes/TextInclude'
import { WidgetInclude, type WidgetSlots } from '../Widget'
import { WidgetGridEdit } from './WidgetGridEdit'
import { WidgetGridGeometry } from './WidgetGridGeometry'
import { WidgetGridItems } from './WidgetGridItems'
import { WidgetGridKeyboard } from './WidgetGridKeyboard'
import { WidgetGridPointer } from './WidgetGridPointer'
import { WidgetGridSettings } from './WidgetGridSettings'
import { WidgetGridWidget } from './WidgetGridWidget'

import type { WidgetGridRenderItem } from './basicTypes'
import type { WidgetGridProps } from './props'
import type {
  WidgetGridComponents,
  WidgetGridEmits,
  WidgetGridSlots
} from './types'

/** WidgetGrid dependency constructors type / Тип конструкторов зависимостей WidgetGrid */
export type WidgetGridConstructors = {
  /** Editing session constructor / Конструктор сессии редактирования */
  edit: typeof WidgetGridEdit
  /** Geometry helper constructor / Конструктор помощника геометрии */
  geometry: typeof WidgetGridGeometry
  /** List helper constructor / Конструктор помощника списка */
  items: typeof WidgetGridItems
  /** Keyboard control constructor / Конструктор управления с клавиатуры */
  keyboard: typeof WidgetGridKeyboard
  /** Pointer control constructor / Конструктор управления указателем */
  pointer: typeof WidgetGridPointer
  /** Grid settings constructor / Конструктор настроек сетки */
  settings: typeof WidgetGridSettings
  /** Text helper constructor / Конструктор помощника по текстам */
  text: typeof TextInclude
  /** Widget component renderer constructor / Конструктор отрисовки компонента виджета */
  widget: typeof WidgetInclude
  /** Widget attributes constructor / Конструктор атрибутов виджетов */
  widgetBinds: typeof WidgetGridWidget
}

/**
 * Base class for working with the WidgetGrid component.
 *
 * Базовый класс для работы с компонентом WidgetGrid.
 */
export class WidgetGrid extends DesignLogicAbstract<
  HTMLDivElement,
  WidgetGridComponents,
  WidgetGridEmits,
  WidgetGridSlots,
  WidgetGridProps,
  WidgetGridConstructors
> {
  /** Identifier of the keyboard hint / Идентификатор подсказки по клавиатуре */
  readonly hintId: string = getCurrentInstance() ? useId() : getElementId()

  /** Identifier of the hint of the resize handle / Идентификатор подсказки маркера изменения размера */
  readonly resizeHintId: string = `${this.hintId}-resize`

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<WidgetGridConstructors> = {
    edit: {
      item: WidgetGridEdit,
      parameters: () => [
        this.props,
        () => this.i('geometry'),
        () => this.i('items'),
        () => this.i('text')
      ]
    },
    geometry: {
      item: WidgetGridGeometry,
      parameters: () => [
        this.element,
        this.naming
      ]
    },
    items: {
      item: WidgetGridItems,
      parameters: () => [
        this.props,
        () => this.i('settings'),
        this.emits
      ]
    },
    keyboard: {
      item: WidgetGridKeyboard,
      parameters: () => [
        () => this.i('edit'),
        () => this.i('geometry')
      ]
    },
    pointer: {
      item: WidgetGridPointer,
      parameters: () => [
        this.props,
        () => this.i('edit'),
        () => this.i('geometry'),
        () => this.i('items')
      ]
    },
    settings: {
      item: WidgetGridSettings,
      parameters: () => [
        this.props,
        this.element,
        this.naming,
        () => this.i('geometry')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    widget: {
      item: WidgetInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    widgetBinds: {
      item: WidgetGridWidget,
      parameters: () => [
        this.props,
        this.naming,
        () => this.i('edit'),
        () => this.i('items'),
        this.hintId,
        this.resizeHintId
      ]
    }
  }

  /**
   * Returns the bindings of the grid body: pointer and keyboard control while editing.
   *
   * Возвращает привязки тела сетки: управление указателем и клавиатурой во время редактирования.
   * @returns body bindings / привязки тела
   */
  get binds(): ConstrBind {
    if (!this.isEditable()) {
      return {}
    }

    return {
      onPointerdown: this.i('pointer').onPointerdown,
      onKeydown: this.i('keyboard').onKeydown,
      onDragstart: this.onDragstart
    }
  }

  /**
   * Values for the class.
   *
   * Значения для класса.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('extend')]: this.i('items').isManual(),
      [this.naming.getStatusClass('dragging')]: Boolean(this.i('edit').drag.value)
    }
  }

  /**
   * CSS variables of the grid body: columns, rows, row height and gap.
   *
   * CSS-переменные тела сетки: колонки, строки, высота строки и промежуток.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    return this.i('settings').styles
  }

  /**
   * Checks whether the user can edit the grid.
   *
   * Проверяет, может ли пользователь редактировать сетку.
   * @returns true if editable / true, если редактируемая
   */
  isEditable(): boolean {
    return this.i('edit').isEditable()
  }

  /**
   * Checks whether the widgets come from the list.
   *
   * Проверяет, берутся ли виджеты из списка.
   * @returns true if the list is set / true, если список задан
   */
  isList(): boolean {
    return this.props.list !== undefined
  }

  /**
   * Returns the attributes of the placeholder of a widget.
   *
   * Возвращает атрибуты заполнителя виджета.
   * @param value identifier of the widget / идентификатор виджета
   * @returns attributes, or undefined if this widget is not dragged / атрибуты или undefined, если этот виджет не перетаскивается
   */
  getPlaceholder(value: string): ConstrBind | undefined {
    return this.i('widgetBinds').getPlaceholder(value)
  }

  /**
   * Returns the widgets in the order of rendering.
   *
   * Возвращает виджеты в порядке отрисовки.
   * @returns widgets prepared for rendering / виджеты, подготовленные к рендерингу
   */
  getRenderItems(): WidgetGridRenderItem[] {
    const preview = this.i('edit').preview.value

    if (!preview) {
      return this.i('items').rendered.value
    }

    return preview.list.map((item, index) => ({
      item,
      index,
      placement: preview.placements.get(item.value) ?? {}
    }))
  }

  /**
   * Returns the text which is announced after a change.
   *
   * Возвращает текст, озвучиваемый после изменения.
   * @returns announced text / озвучиваемый текст
   */
  getStatus(): string {
    return this.i('edit').status.value
  }

  /**
   * Returns the keyboard hint for screen readers.
   *
   * Возвращает подсказку по клавиатуре для программ чтения с экрана.
   * @returns hint text / текст подсказки
   */
  getTextHint(): string | undefined {
    return this.i('text').widgetHint
  }

  /**
   * Returns the hint of the resize handle for screen readers.
   *
   * Возвращает подсказку маркера изменения размера для программ чтения с экрана.
   * @returns hint text / текст подсказки
   */
  getTextResizeHint(): string | undefined {
    return this.i('text').widgetResizeHint
  }

  /**
   * Moves a widget from the code.
   *
   * Перемещает виджет из кода.
   * @param value identifier of the widget / идентификатор виджета
   * @param x column, or the index in the list in the automatic modes / колонка или индекс в списке в автоматических режимах
   * @param y row / строка
   * @returns true if the list has been changed / true, если список изменён
   */
  move(value: string, x: number, y?: number): boolean {
    return this.i('edit').moveTo(value, x, y)
  }

  /**
   * Renders the placeholder of the dragged widget and the widget itself.
   *
   * Отрисовывает заполнитель перетаскиваемого виджета и сам виджет.
   * @param renderItem widget prepared for rendering / виджет, подготовленный к рендерингу
   * @param slots slots of the widget component / слоты компонента виджета
   * @returns rendered nodes of the widget / отрисованные узлы виджета
   */
  renderWidget(renderItem: WidgetGridRenderItem, slots: WidgetSlots): VNode[] {
    const { value } = renderItem.item

    return this.i('widget').render(
      slots,
      this.i('widgetBinds').getBinds(renderItem),
      undefined,
      value
    )
  }

  /**
   * Changes the size of a widget from the code.
   *
   * Изменяет размер виджета из кода.
   * @param value identifier of the widget / идентификатор виджета
   * @param width number of columns / количество колонок
   * @param height number of rows / количество строк
   * @returns true if the list has been changed / true, если список изменён
   */
  resize(value: string, width: number, height: number): boolean {
    return this.i('edit').resizeTo(value, width, height)
  }

  /**
   * Stops the native dragging of images and links while editing.
   *
   * Останавливает нативное перетаскивание изображений и ссылок во время редактирования.
   * @param event drag event / событие перетаскивания
   */
  protected readonly onDragstart = (event: Event): void => {
    event.preventDefault()
  }
}
