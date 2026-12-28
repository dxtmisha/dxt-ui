import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isEnter,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import type { AriaList } from '../../types/ariaTypes'
import { IconInclude } from '../Icon'
import { RippleInclude } from '../Ripple'

import type { CalendarEventProps } from './props'
import type {
  CalendarEventComponents,
  CalendarEventEmits,
  CalendarEventSlots
} from './types'

/** CalendarEvent dependency constructors type / Тип конструкторов зависимостей CalendarEvent */
export type CalendarEventConstructors = {
  /** Description include constructor / Конструктор включения описания */
  description: typeof DescriptionInclude
  /** Enabled state helper constructor / Конструктор помощника состояния активности */
  enabled: typeof EnabledInclude
  /** Icon include constructor / Конструктор включения иконки */
  icon: typeof IconInclude
  /** Label include constructor / Конструктор включения заголовка */
  label: typeof LabelInclude
  /** Ripple include constructor / Конструктор включения эффекта волны */
  ripple: typeof RippleInclude
}

/**
 * Orchestrator class for a single interactive calendar event pill, marker, or timeline card.
 *
 * Класс-оркестратор для отдельного интерактивного события календаря (плашки, метки или карточки расписания).
 */
export class CalendarEvent extends DesignLogicAbstract<
  HTMLElement,
  CalendarEventComponents,
  CalendarEventEmits,
  CalendarEventSlots,
  CalendarEventProps,
  CalendarEventConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarEventConstructors> = {
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        undefined,
        'span'
      ]
    },
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    icon: {
      item: IconInclude,
      canCreate: () => IconInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          disabled: this.props.disabled
        })
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        false,
        undefined,
        'span',
        true
      ]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => this.isInteractive() && RippleInclude.is(this.props),
      parameters: () => [
        this.naming,
        () => this.i('enabled'),
        this.components
      ]
    }
  }

  /**
   * Constructor for CalendarEvent.
   *
   * Конструктор для CalendarEvent.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarEventProps>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarEventComponents, CalendarEventProps>,
    slots?: CalendarEventSlots,
    emits?: ConstrEmit<CalendarEventEmits>,
    constructors?: Partial<CalendarEventConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )
  }

  /**
   * ARIA attributes for the event root element.
   *
   * ARIA-атрибуты для корневого элемента события.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    const tag = this.tag

    return {
      ...this.i('enabled').aria,
      ...AriaStaticInclude.label(this.props.ariaLabel),
      ...(this.props.selected ? AriaStaticInclude.pressed(true) : {}),
      ...(tag === 'div' ? AriaStaticInclude.role('button') : {})
    }
  }

  /**
   * Root element bindings including button type, ARIA, keyboard, and click handlers.
   *
   * Привязки корневого элемента, включая тип кнопки, ARIA, клавиатуру и обработчик клика.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const tag = this.tag
    const title = this.title

    return {
      ...this.aria,
      ...(title ? { title } : {}),
      ...(tag === 'button' ? { type: 'button', disabled: this.i('enabled').isDisabledOrUndefined } : {}),
      ...(tag === 'div' ? { tabindex: this.isInteractive() ? 0 : undefined, onKeydown: this.onKeydown } : {}),
      onClick: this.onClick
    }
  }

  /**
   * ARIA attributes for the decorative leading color dot.
   *
   * ARIA-атрибуты для декоративной цветной точки-индикатора.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get dotAria(): AriaList {
    return AriaStaticInclude.hidden(true)
  }

  /**
   * Resolved root HTML tag name.
   *
   * Имя корневого HTML-тега.
   * @returns HTML tag name / имя HTML-тега
   */
  get tag(): string {
    return this.props.tag ?? 'button'
  }

  /**
   * Builds the native tooltip title text from label, time, and description.
   *
   * Формирует текст нативной подсказки title из заголовка, времени и описания.
   * @returns tooltip string or undefined / текст подсказки или undefined
   */
  get title(): string | undefined {
    const parts: string[] = []

    if (isFilled(this.props.label)) {
      parts.push(String(this.props.label))
    }

    if (isFilled(this.props.time)) {
      parts.push(String(this.props.time))
    }

    if (isFilled(this.props.description)) {
      parts.push(String(this.props.description))
    }

    return parts.length > 0 ? parts.join('\n') : undefined
  }

  /**
   * Checks whether a leading color dot should be rendered.
   *
   * Проверяет, должна ли отображаться ведущая цветная точка.
   * @returns true if dot should render / true, если точка должна отображаться
   */
  isDot(): boolean {
    if (IconInclude.is(this.props) || this.props.allDay || this.props.card) {
      return false
    }

    return this.props.dot !== false
  }

  /**
   * Checks whether the event can respond to pointer clicks.
   *
   * Проверяет, может ли событие реагировать на клики.
   * @returns true if neither disabled nor readonly / true, если не отключено и не readonly
   */
  isInteractive(): boolean {
    return this.i('enabled').isEnabled
  }

  /**
   * Handles click activation on the event element.
   *
   * Обрабатывает клик по элементу события.
   * @param event mouse event / событие мыши
   */
  readonly onClick = (event: MouseEvent): void => {
    event.stopPropagation()

    if (!this.isInteractive()) {
      event.preventDefault()
      return
    }

    this.emits?.('click', event)
  }

  /**
   * Handles Enter and Space keyboard activation when rendered as a non-native `div` element.
   *
   * Обрабатывает активацию клавишами Enter и Space при рендеринге в виде `div`.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing || !this.isInteractive()) {
      return
    }

    if (isEnter(event) || event.key === ' ' || event.code === 'Space') {
      event.preventDefault()
      event.stopPropagation()
      this.emits?.('click', event as unknown as MouseEvent)
    }
  }
}
