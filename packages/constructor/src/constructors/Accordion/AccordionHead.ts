import { mergeProps, type Ref, shallowRef } from 'vue'
import { type ConstrBind, getElementId, getObjectNoUndefined, isFilledOrNumber, isFunction } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { CellExpose } from '../Cell'
import type { AccordionProps } from './props'
import type { AccordionSlots } from './types'

/**
 * Class representing the header element logic of the Accordion component.
 * It manages cell element bindings and ARIA accessibility attributes.
 *
 * Класс, представляющий логику головного элемента компонента Accordion.
 * Управляет привязками элемента ячейки и ARIA-атрибутами доступности.
 */
export class AccordionHead {
  /** Reference to the head cell component / Ссылка на компонент ячейки заголовка */
  readonly element: Ref<CellExpose | undefined> = shallowRef<CellExpose>()

  /** Unique element identifier for label ARIA binding / Уникальный идентификатор элемента для ARIA-привязки метки */
  readonly labelId: string = getElementId()

  /** Unique element identifier for description ARIA binding / Уникальный идентификатор элемента для ARIA-привязки описания */
  readonly descriptionId: string = getElementId()

  /**
   * Constructor for initializing AccordionHead properties.
   *
   * Конструктор для инициализации свойств AccordionHead.
   * @param props component properties / свойства компонента
   * @param slots component slots / слоты компонента
   */
  constructor(
    protected readonly props: Readonly<AccordionProps>,
    protected readonly slots?: AccordionSlots
  ) {}

  /**
   * Returns bindings for the header cell.
   *
   * Возвращает привязки для ячейки заголовка.
   * @returns bindings object / объект привязок
   */
  get binds(): ConstrBind {
    return mergeProps(
      this.props.cellAttrs ?? {},
      getObjectNoUndefined({
        description: this.props.description,
        label: this.props.label,
        icon: this.props.icon,
        iconTrailing: this.props.iconArrowDown
      }),
      {
        ref: this.element,

        dynamic: false,

        descriptionId: this.getDescriptionId(),
        labelId: this.getLabelId()
      },
      this.getBindsDisabled()
    )
  }

  /**
   * Returns ARIA attributes that expose a disabled header as a disabled button
   * named by its label and described by its description.
   *
   * Возвращает ARIA-атрибуты, представляющие отключённый заголовок как отключённую кнопку
   * с именем по названию и пояснением по описанию.
   * @returns bindings object / объект привязок
   */
  protected getBindsDisabled(): ConstrBind {
    if (!this.props.cellAttrs?.disabled) {
      return {}
    }

    const section = this.getBindsSection()

    return {
      ...AriaStaticInclude.role('button'),
      ...AriaStaticInclude.disabled(true),
      ...AriaStaticInclude.labelledby(section['aria-labelledby']),
      ...AriaStaticInclude.describedby(section['aria-describedby'])
    }
  }

  /**
   * Returns bindings for the motion transform section (state and ARIA attributes).
   *
   * Возвращает привязки для секции motion transform (состояние и ARIA-атрибуты).
   * @param open resolved open flag / разрешённый флаг открытия
   * @returns bindings object / объект привязок
   */
  getBindsSection(open?: boolean): ConstrBind {
    const hasLabel = isFilledOrNumber(this.props.label)
      || isFilledOrNumber(this.props.cellAttrs?.label)
      || isFunction(this.slots?.label)
    const hasDescription = isFilledOrNumber(this.props.description)
      || isFilledOrNumber(this.props.cellAttrs?.description)
      || isFunction(this.slots?.description)

    return {
      'adaptive': 'planeAlways',
      'inDom': true,
      'open': open,
      'section': true,

      ...AriaStaticInclude.labelledby(hasLabel ? this.getLabelId() : undefined),
      ...AriaStaticInclude.describedby(hasDescription ? this.getDescriptionId() : undefined),

      'data-divider': this.props.divider ? 'divider' : undefined
    }
  }

  /**
   * Returns the resolved description identifier for ARIA binding.
   *
   * Возвращает итоговый идентификатор описания для ARIA-привязки.
   * @returns description element ID / идентификатор элемента описания
   */
  getDescriptionId(): string {
    return this.props.descriptionId || this.descriptionId
  }

  /**
   * Returns the resolved label identifier for ARIA binding.
   *
   * Возвращает итоговый идентификатор метки для ARIA-привязки.
   * @returns label element ID / идентификатор элемента метки
   */
  getLabelId(): string {
    return this.props.labelId || this.labelId
  }
}
