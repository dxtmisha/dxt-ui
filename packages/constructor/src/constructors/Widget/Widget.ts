import { isFilled } from '@dxtmisha/functional-basic'
import {
  type ConstrBind,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { TextInclude } from '../../classes/TextInclude'
import { WidgetCascade } from './WidgetCascade'

import type { WidgetProps } from './props'
import type {
  WidgetComponents,
  WidgetEmits,
  WidgetSlots
} from './types'

/** Widget dependency constructors type / Тип конструкторов зависимостей Widget */
export type WidgetConstructors = {
  /** Text helper constructor / Конструктор помощника по текстам */
  text: typeof TextInclude
}

/**
 * Base class for working with the Widget component.
 *
 * Базовый класс для работы с компонентом Widget.
 */
export class Widget extends DesignLogicAbstract<
  HTMLDivElement,
  WidgetComponents,
  WidgetEmits,
  WidgetSlots,
  WidgetProps,
  WidgetConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<WidgetConstructors> = {
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Returns the root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return isFilled(this.props.value) ? { 'data-value': this.props.value } : {}
  }

  /**
   * CSS variables with the place and size of the widget for all breakpoints.
   *
   * CSS-переменные с местом и размером виджета для всех точек перелома.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    return WidgetCascade.toStyles(
      this.naming,
      {
        x: this.props.x,
        y: this.props.y,
        width: this.props.width,
        height: this.props.height
      },
      this.props.adaptive
    )
  }

  /**
   * Tag name.
   *
   * Название тега.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag || 'div'
  }

  /**
   * Checks whether the content is blocked, so that it does not get focus and events.
   *
   * Проверяет, заблокировано ли содержимое, чтобы оно не получало фокус и события.
   * @returns true if the content is blocked / true, если содержимое заблокировано
   */
  isContentInert(): boolean {
    return Boolean((this.props.editing || this.props.contentInert) && !this.props.contentActive)
  }

  /**
   * Checks whether the resize handle is shown.
   *
   * Проверяет, отображается ли маркер изменения размера.
   * @returns true if the handle is shown / true, если маркер отображается
   */
  isHandle(): boolean {
    return Boolean(this.props.editing && this.props.resizable)
  }

  /**
   * Accessible label of the resize handle.
   *
   * Доступная подпись маркера изменения размера.
   * @returns label text / текст подписи
   */
  getTextResize(): string | undefined {
    return this.i('text').widgetResize
  }
}
