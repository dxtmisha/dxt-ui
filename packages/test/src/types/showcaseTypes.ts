import type { Component, VNode } from 'vue'
import type { ConstrItem } from '@dxtmisha/functional'

/**
 * Slots interface for the `DxtTestShowcaseItem` component.
 *
 * Интерфейс слотов компонента `DxtTestShowcaseItem`.
 */
export interface TestShowcaseItemSlots {
  /** Default slot for demonstration content when `component` prop is omitted / Слот по умолчанию для демонстрационного контента (если не передан prop `component`) */
  default?(): VNode[]
}

/**
 * Props interface for the `DxtTestShowcaseItem` component.
 *
 * Интерфейс входных параметров (`props`) компонента `DxtTestShowcaseItem`.
 */
export interface TestShowcaseItemProps {
  /** Header or title of the showcased item / Заголовок или название демонстрируемого элемента */
  label?: string | number
  /** Text description or note for the demonstration / Текстовое описание или пояснение к демонстрации */
  description?: string
  /** Vue component definition or HTML tag name rendered in the preview area / Экземпляр, определение Vue-компонента или имя HTML-тега для отрисовки в области предпросмотра */
  component?: Component | string
  /** Props and attributes object passed to the rendered component / Объект входных параметров (`props`/атрибутов), передаваемых в компонент */
  binds?: ConstrItem
  /** Component name displayed in the code block / Название компонента для отображения в блоке с кодом */
  name?: string
}
