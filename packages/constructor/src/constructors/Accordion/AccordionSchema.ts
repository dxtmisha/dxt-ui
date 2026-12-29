import type { VNode } from 'vue'
import { isFilledOrNumber, isFunction, type NumberOrString } from '@dxtmisha/functional'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList } from '../../types/schemaTypes'
import type { AccordionProps } from './props'
import type { AccordionSlots } from './types'

/**
 * Schema.org microdata for an FAQ Accordion item (`Question` and `Answer`).
 * Pairs with `SchemaStaticInclude.scope('FAQPage')` on a parent container.
 *
 * Микроразметка schema.org для элемента FAQ Accordion (`Question` и `Answer`).
 * Используется в паре с `SchemaStaticInclude.scope('FAQPage')` на родительском контейнере.
 */
export class AccordionSchema {
  /**
   * Checks whether `Question` / `Answer` microdata should be emitted.
   *
   * Проверяет, нужно ли выводить микроразметку `Question` / `Answer`.
   * @param props component properties / свойства компонента
   * @param slots component slots / слоты компонента
   * @returns true when enabled with a label, answer slot, and no skeleton / true, если включена с заголовком, слотом ответа и без скелетона
   */
  static is(props: Readonly<AccordionProps>, slots?: AccordionSlots): boolean {
    return Boolean(
      props.schema
      && !props.cellAttrs?.isSkeleton
      && isFunction(slots?.default)
      && (
        isFilledOrNumber(props.label)
        || isFilledOrNumber(props.cellAttrs?.label)
        || isFunction(slots?.label)
      )
    )
  }

  /**
   * Constructor for AccordionSchema.
   *
   * Конструктор для AccordionSchema.
   * @param props component properties / свойства компонента
   * @param slots component slots / слоты компонента
   */
  constructor(
    protected readonly props: Readonly<AccordionProps>,
    protected readonly slots?: AccordionSlots
  ) {
  }

  /**
   * Microdata attributes for the answer container (`acceptedAnswer`).
   *
   * Атрибуты микроразметки для контейнера ответа (`acceptedAnswer`).
   * @returns microdata attributes / атрибуты микроразметки
   */
  get answerBinds(): SchemaList {
    return this.is() ? SchemaStaticInclude.item('acceptedAnswer', 'Answer') : {}
  }

  /**
   * Microdata attributes for the answer text wrapper (`text`).
   *
   * Атрибуты микроразметки для обёртки текста ответа (`text`).
   * @returns microdata attributes / атрибуты микроразметки
   */
  get answerTextBinds(): SchemaList {
    return this.is() ? SchemaStaticInclude.property('text') : {}
  }

  /**
   * Microdata attributes for the root question container (`mainEntity`).
   *
   * Атрибуты микроразметки для корневого контейнера вопроса (`mainEntity`).
   * @returns microdata attributes / атрибуты микроразметки
   */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.item('mainEntity', 'Question') : {}
  }

  /**
   * Microdata attributes for the slotted question heading (`name`).
   *
   * Атрибуты микроразметки для слота заголовка вопроса (`name`).
   * @returns microdata attributes / атрибуты микроразметки
   */
  get nameBinds(): SchemaList {
    return this.is() && isFunction(this.slots?.label) ? SchemaStaticInclude.property('name') : {}
  }

  /**
   * Whether the microdata is enabled. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return AccordionSchema.is(this.props, this.slots)
  }

  /**
   * Renders a hidden `name` meta tag when the question label comes from props instead of the `#label` slot.
   *
   * Отрисовывает скрытый мета-тег `name`, когда текст вопроса передан через пропсы, а не слот `#label`.
   * @returns array of microdata VNodes / массив VNode микроразметки
   */
  render(): VNode[] {
    if (!this.is() || isFunction(this.slots?.label)) {
      return []
    }

    return SchemaStaticInclude.renderMeta('name', this.getLabel())
  }

  /**
   * Resolves the plain question label from props or `cellAttrs`.
   *
   * Возвращает текст вопроса из пропсов или `cellAttrs`.
   * @returns label value or undefined / значение метки или undefined
   */
  protected getLabel(): NumberOrString | undefined {
    const label = this.props.label ?? this.props.cellAttrs?.label

    return isFilledOrNumber(label) ? label : undefined
  }
}
