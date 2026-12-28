import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { ClockInputSegment } from './basicTypes'
import { ClockInput } from './ClockInput'

import type { ClockInputPropsBasic } from './props'
import type {
  ClockInputClasses,
  ClockInputComponents,
  ClockInputEmits,
  ClockInputExpose,
  ClockInputSlots
} from './types'

/**
 * ClockInputDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ClockInputDesign.
 */
export class ClockInputDesign<
  COMP extends ClockInputComponents,
  EXPOSE extends ClockInputExpose,
  CLASSES extends ClockInputClasses,
  P extends ClockInputPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ClockInputEmits,
    EXPOSE,
    ClockInputSlots,
    CLASSES,
    P
  > {
  /** ClockInput logic constructor / Логический конструктор ClockInput */
  protected readonly item: ClockInput

  /**
   * Constructor for creating a ClockInputDesign instance.
   *
   * Конструктор для создания экземпляра ClockInputDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ClockInputEmits, P>,
    ItemConstructor: typeof ClockInput = ClockInput
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the units separated by colons.
   *
   * Рендерит единицы, разделённые двоеточиями.
   * @returns array of VNodes / массив VNode
   */
  readonly renderUnits = (): VNode[] => {
    const units: VNode[] = []

    this.item.i('display').getSegments().forEach((segment, index) => {
      if (index > 0) {
        units.push(
          h('span', {
            key: `separator-${segment.view}`,
            class: this.classes?.value.separator,
            ...this.item.ariaDecoration
          }, ':')
        )
      }

      units.push(this.renderSegment(segment))
    })

    return units
  }

  /**
   * Renders the AM/PM switch of the 12-hour format.
   *
   * Рендерит переключатель AM/PM для 12-часового формата.
   * @returns array of VNodes / массив VNode
   */
  readonly renderPeriod = (): VNode[] => {
    if (!this.item.i('display').isPeriodVisible()) {
      return []
    }

    const state = this.item.i('state')

    return this.item.callInstance('clockPeriod', item => item.is
      ? item.render(undefined, {
          'modelValue': state.period,
          'disabled': this.props.disabled,
          'readonly': this.props.readonly,
          'onUpdate:modelValue': (period?: ClockPeriodType) => state.setPeriod(period)
        })
      : [], [])
  }

  /**
   * Renders one unit: a numeric field, or a button in button mode.
   *
   * Рендерит одну единицу: числовое поле или кнопку в режиме button.
   * @param segment unit data / данные единицы
   * @returns unit VNode / VNode единицы
   */
  renderSegment(segment: ClockInputSegment): VNode {
    return this.item.i('display').isInput()
      ? this.renderField(segment)
      : this.renderButton(segment)
  }

  /**
   * Renders a unit as a button.
   *
   * Рендерит единицу кнопкой.
   * @param segment unit data / данные единицы
   * @returns button VNode / VNode кнопки
   */
  renderButton(segment: ClockInputSegment): VNode {
    return h(
      'button',
      {
        'key': `button-${segment.view}`,
        'type': 'button',
        'class': this.getSegmentClass(segment),
        'disabled': Boolean(this.props.disabled),
        ...this.item.getAriaButton(segment),
        'data-view': segment.view,
        'onClick': () => this.item.i('state').setView(segment.view)
      },
      segment.text
    )
  }

  /**
   * Renders a unit as a numeric field with a caption.
   *
   * Рендерит единицу числовым полем с подписью.
   * @param segment unit data / данные единицы
   * @returns field VNode / VNode поля
   */
  renderField(segment: ClockInputSegment): VNode {
    const event = this.item.i('event')

    return h(
      'label',
      {
        key: `field-${segment.view}`,
        class: this.classes?.value.field
      },
      [
        h('input', {
          'class': this.getSegmentClass(segment),
          'type': 'text',
          'inputmode': 'numeric',
          'maxlength': 2,
          'autocomplete': 'off',
          'value': segment.text,
          'disabled': Boolean(this.props.disabled),
          'readonly': Boolean(this.props.readonly),
          ...this.item.getAriaField(segment),
          'data-view': segment.view,
          'onFocus': (focusEvent: FocusEvent) => event.onFocus(segment.view, focusEvent),
          'onMouseup': (mouseEvent: MouseEvent) => event.onMouseup(mouseEvent),
          'onBlur': () => this.item.i('state').completeText(segment.view),
          'onInput': (inputEvent: Event) => event.onInput(segment.view, inputEvent),
          'onKeydown': (keyboardEvent: KeyboardEvent) => event.onKeydown(segment, keyboardEvent),
          'onPaste': (pasteEvent: ClipboardEvent) => event.onPaste(pasteEvent)
        }),
        h('span', {
          class: this.classes?.value.caption,
          ...this.item.ariaDecoration
        }, segment.label)
      ]
    )
  }

  /**
   * Initialization of exposed properties and methods.
   *
   * Инициализация экспортируемых свойств и методов.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {
      getValue: () => this.item.i('state').value,
      getParts: () => ({ ...this.item.i('state').draft.value }),
      isValid: () => this.item.i('state').isCorrect(),
      reset: () => this.item.i('state').reset(),
      focus: (view?: ClockInputSegment['view']) => this.item.i('event').focus(view)
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        field: this.naming.getSubClass('field'),
        segment: this.naming.getSubClass('segment'),
        caption: this.naming.getSubClass('caption'),
        separator: this.naming.getSubClass('separator')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the group of time units.
   *
   * Рендерит группу единиц времени.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.aria,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderUnits(),
        ...this.renderPeriod()
      ]
    )
  }

  /**
   * Returns the classes of a unit.
   *
   * Возвращает классы единицы.
   * @param segment unit data / данные единицы
   * @returns class list / список классов
   */
  protected getSegmentClass(segment: ClockInputSegment): unknown[] {
    return [
      this.classes?.value.segment,
      { [this.naming.getStatusClass('selected')]: segment.isSelected }
    ]
  }
}
