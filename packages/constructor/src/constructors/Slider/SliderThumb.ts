// ai-none

import { computed, shallowRef } from 'vue'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { AriaList } from '../../types/ariaTypes'

import type { SliderMarks } from './SliderMarks'
import type { SliderMarksData } from './SliderMarksData'
import type { SliderValue } from './SliderValue'

import type { SliderMarkItem, SliderThumbSlot } from './basicTypes'
import type { SliderPropsBasic } from './props'

/**
 * Abstract class representing a slider thumb handle and its associated label element.
 * Manages element references, BoundingClientRect calculation, focus control, and label text retrieval.
 *
 * Абстрактный класс, представляющий ползунок слайдера и связанный с ним элемент метки.
 * Управляет ссылками на элементы, вычислением BoundingClientRect, фокусом и получением текста метки.
 */
export abstract class SliderThumb {
  /** Target element reference for thumb handle button / Ссылка на целевой элемент кнопки ползунка */
  readonly element = shallowRef<HTMLElement | undefined>(undefined)

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props properties / свойства
   * @param marks getter returning slider marks manager / функция, возвращающая менеджер меток слайдера
   * @param marksData getter returning slider marks data manager / функция, возвращающая менеджер данных меток слайдера
   * @param valueItem getter returning slider value manager / функция, возвращающая менеджер значения слайдера
   * @param text getter returning localized text manager / функция, возвращающая менеджер локализованных текстов
   */
  constructor(
    protected readonly props: Readonly<SliderPropsBasic>,
    protected readonly marks: () => SliderMarks,
    protected readonly marksData: () => SliderMarksData,
    protected readonly valueItem: () => SliderValue,
    protected readonly text: () => TextInclude
  ) { }

  /** Computed normalized mark item for this thumb value / Вычисляемый нормализованный элемент метки для значения этого ползунка */
  readonly item = computed<SliderMarkItem>(() => this.marks().getItem(this.mark))

  /**
   * Returns the accessible name of the thumb handle button.
   *
   * Возвращает доступное имя кнопки ползунка.
   * @returns name or undefined when nothing names the thumb / имя или undefined, если назвать ползунок нечем
   */
  get accessibleName(): string | undefined {
    return [this.props.ariaLabel, this.rangeName]
      .filter(Boolean)
      .join(', ') || undefined
  }

  /**
   * Returns ARIA attributes list for thumb handle button element.
   *
   * Возвращает список ARIA-атрибутов для элемента кнопки ползунка.
   * @returns ARIA attributes list / список ARIA-атрибутов
   */
  get aria(): AriaList {
    const aria: AriaList = {
      ...AriaStaticInclude.role('slider'),
      ...AriaStaticInclude.label(this.accessibleName),
      ...AriaStaticInclude.labelledby(this.accessibleName ? undefined : this.props.ariaLabelledby),
      ...AriaStaticInclude.describedby(this.props.ariaDescribedby),
      ...(this.props.ariaInvalid ? AriaStaticInclude.invalid(true) : {}),
      ...AriaStaticInclude.valueMinMax(
        this.value,
        this.valuemin,
        this.valuemax
      ),
      ...AriaStaticInclude.orientation(this.props.vertical ? 'vertical' : 'horizontal'),
      ...AriaStaticInclude.readonly(Boolean(this.props.readonly))
    }

    if (
      this.marksData().is()
      && this.label !== String(this.value)
    ) {
      aria['aria-valuetext'] = this.label
    }

    return aria
  }

  /**
   * Returns text string for thumb label.
   *
   * Возвращает текстовую строку для метки ползунка.
   * @returns label text / текст метки
   */
  get label(): string {
    return this.getItem().label
  }

  /**
   * Returns current numeric mark for this thumb.
   *
   * Возвращает текущее числовое значение метки для этого ползунка.
   * @returns numeric mark / числовое значение метки
   */
  abstract get mark(): number

  /**
   * Returns the text that tells the thumbs of a range apart.
   *
   * Возвращает текст, который различает ползунки диапазона.
   * @returns range part name or undefined for a single thumb / название части диапазона или undefined для одиночного ползунка
   */
  abstract get rangeName(): string | undefined

  /**
   * Returns BoundingClientRect for thumb handle button element.
   *
   * Возвращает BoundingClientRect для элемента кнопки ползунка.
   * @returns DOMRect or undefined / DOMRect или undefined
   */
  get rectangle(): DOMRect | undefined {
    return this.getElement()?.getBoundingClientRect()
  }

  /**
   * Returns current numeric value for this thumb.
   *
   * Возвращает текущее числовое значение для этого ползунка.
   * @returns numeric value / числовое значение
   */
  abstract get value(): number

  /**
   * Returns minimum allowed value for ARIA attributes.
   *
   * Возвращает минимально допустимое значение для ARIA-атрибутов.
   * @returns minimum numeric value / минимальное числовое значение
   */
  abstract get valuemin(): number

  /**
   * Returns maximum allowed value for ARIA attributes.
   *
   * Возвращает максимально допустимое значение для ARIA-атрибутов.
   * @returns maximum numeric value / максимальное числовое значение
   */
  abstract get valuemax(): number

  /**
   * Returns thumb handle button element instance.
   *
   * Возвращает экземпляр элемента кнопки ползунка.
   * @returns DOM element or undefined / DOM-элемент или undefined
   */
  getElement(): HTMLElement | undefined {
    return this.element.value
  }

  /**
   * Returns current normalized mark item for this thumb.
   *
   * Возвращает текущий нормализованный элемент метки для этого ползунка.
   * @returns mark item / элемент метки
   */
  getItem(): SliderMarkItem {
    return this.item.value
  }

  /**
   * Returns slot payload object containing value and mark item.
   *
   * Возвращает объект данных для слота, содержащий значение и элемент метки.
   * @returns slot payload data / данные для слота
   */
  getSlot(): SliderThumbSlot {
    return {
      value: this.value,
      item: this.getItem()
    }
  }

  /**
   * Sets focus to thumb button element.
   *
   * Устанавливает фокус на элемент кнопки ползунка.
   * @param options native focus options / стандартные параметры фокуса
   */
  focus(options?: FocusOptions): void {
    this.getElement()?.focus(options)
  }
}
