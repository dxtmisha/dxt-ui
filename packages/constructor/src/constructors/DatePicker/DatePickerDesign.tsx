import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { CalendarDayEvent, CalendarValue } from '../Calendar'
import type { DatePickerDisplaySegment, DatePickerMode } from './basicTypes'
import { DatePicker } from './DatePicker'

import type { DatePickerPropsBasic } from './props'
import type {
  DatePickerClasses,
  DatePickerComponents,
  DatePickerEmits,
  DatePickerExpose,
  DatePickerSlots
} from './types'

/**
 * DatePickerDesign rendering and composition class.
 *
 * Класс рендеринга и композиции DatePickerDesign.
 */
export class DatePickerDesign<
  COMP extends DatePickerComponents,
  EXPOSE extends DatePickerExpose,
  CLASSES extends DatePickerClasses,
  P extends DatePickerPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    DatePickerEmits,
    EXPOSE,
    DatePickerSlots,
    CLASSES,
    P
  > {
  /** DatePicker logic orchestrator / Логический оркестратор DatePicker */
  protected readonly item: DatePicker

  /**
   * Constructor for DatePickerDesign.
   *
   * Конструктор для DatePickerDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, DatePickerEmits, P>,
    ItemConstructor: typeof DatePicker = DatePicker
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
   * Renders the summary header using safe VNodes and an optional calendar/input toggle button.
   *
   * Рендерит заголовок сводки с безопасными VNode и кнопкой переключения режима ввода.
   * @returns array containing header VNode or empty array / массив с VNode заголовка или пустой массив
   */
  readonly renderHeader = (): VNode[] => {
    if (this.props.showHeader === false) {
      return []
    }

    const displayView = this.item.i('display').view.value
    const slotContent: VNode[] = []

    if (this.initSlot('header', slotContent, displayView)) {
      return [h('div', { class: this.classes?.value.header }, slotContent)]
    }

    const state = this.item.i('state')
    const text = this.item.i('text')
    const isInput = state.mode === 'input'

    const valueNodes: VNode[] = displayView.single
      ? [this.renderSegment(displayView.single)]
      : [
          ...(displayView.start ? [this.renderSegment(displayView.start)] : []),
          h('span', { class: this.classes?.value.headerSeparator }, displayView.separator ?? ' – '),
          ...(displayView.end ? [this.renderSegment(displayView.end)] : [])
        ]

    const headerChildren: VNode[] = [
      h(
        'div',
        { class: this.classes?.value.headerInfo },
        [
          h('div', { class: this.classes?.value.headerTitle }, displayView.title),
          h('div', { class: this.classes?.value.headerValue }, valueNodes)
        ]
      )
    ]

    if (this.props.allowInput !== false) {
      headerChildren.push(
        this.renderButton({
          'key': 'modeToggle',
          'class': this.classes?.value.headerAction,
          'icon': isInput ? this.props.iconCalendar : this.props.iconEdit,
          'disabled': Boolean(this.props.disabled),
          'aria-label': isInput ? text.calendar : text.enterDate,
          'aria-pressed': isInput ? 'true' : 'false',
          'onClick': () => state.toggleMode()
        }, 'modeToggle')
      )
    }

    return [h('div', { class: this.classes?.value.header }, headerChildren)]
  }

  /**
   * Renders the animated body switching between calendar selection and manual date inputs.
   *
   * Рендерит анимированное тело переключения между календарём и ручным вводом дат.
   * @returns body VNode / VNode тела панели
   */
  readonly renderBody = (): VNode => {
    return h(
      'div',
      { class: this.classes?.value.body },
      this.item.i('motionAxis').render({
        calendar: this.renderCalendarView,
        input: this.renderInputView
      })
    )
  }

  /**
   * Renders either CalendarMultiple (range) or CalendarSelect (single) inside the body.
   *
   * Рендерит CalendarMultiple (диапазон) или CalendarSelect (одиночный) внутри тела панели.
   * @returns array of rendered calendar VNodes / массив отрендеренных VNode календаря
   */
  readonly renderCalendarView = (): VNode[] => {
    const state = this.item.i('state')
    const slots = {
      ...(this.slots?.weekday ? { weekday: this.slots.weekday } : {}),
      ...(this.slots?.day ? { day: this.slots.day } : {}),
      ...(this.slots?.dayExtra ? { dayExtra: this.slots.dayExtra } : {})
    }
    const commonProps = {
      'modelValue': state.draftValue.value,
      'min': this.props.min,
      'max': this.props.max,
      'locale': this.props.locale,
      'today': this.props.today,
      'disabledDates': this.props.disabledDates,
      'disabled': this.props.disabled,
      'readonly': this.props.readonly,
      'isSkeleton': this.props.isSkeleton,
      'onUpdate:modelValue': (value: CalendarValue) => {
        state.draftValue.value = value
      },
      'onSelect': (event: CalendarDayEvent, value: CalendarValue) => state.onCalendarSelect(event, value)
    }

    const calendarNodes = this.props.range
      ? this.item.callInstance('calendarMultiple', item => item.render(slots, { ...commonProps, range: true }), [])
      : this.item.callInstance('calendarSelect', item => item.render(slots, { ...commonProps, range: false }), [])

    return [h('div', { class: this.classes?.value.calendar }, calendarNodes)]
  }

  /**
   * Renders manual date input field(s) using the connected Input sub-component or native input fallback.
   *
   * Рендерит поля ручного ввода дат через субкомпонент Input или нативный input.
   * @returns array containing inputs wrapper VNode / массив с VNode обёртки полей ввода
   */
  readonly renderInputView = (): VNode[] => {
    const state = this.item.i('state')
    const text = this.item.i('text')

    if (!this.props.range) {
      return [
        h(
          'div',
          { class: this.classes?.value.inputs },
          [
            this.renderDateInput(
              state.startInputText.value,
              text.enterDate,
              this.props.inputAttrs as Record<string, unknown> | undefined,
              state.onStartInput
            )
          ]
        )
      ]
    }

    return [
      h(
        'div',
        { class: this.classes?.value.inputs },
        [
          this.renderDateInput(
            state.startInputText.value,
            text.startDate,
            this.props.startInputAttrs as Record<string, unknown> | undefined,
            state.onStartInput
          ),
          this.renderDateInput(
            state.endInputText.value,
            text.endDate,
            this.props.endInputAttrs as Record<string, unknown> | undefined,
            state.onEndInput
          )
        ]
      )
    ]
  }

  /**
   * Renders the footer slot or default ActionsInclude confirmation bar.
   *
   * Рендерит пользовательский слот footer или панель действий ActionsInclude.
   * @returns array of footer VNodes / массив VNode подвала
   */
  readonly renderFooter = (): VNode[] => {
    const state = this.item.i('state')
    const slotContent: VNode[] = []

    if (
      this.initSlot('footer', slotContent, {
        confirm: () => state.confirm(),
        cancel: () => state.cancel(),
        isValid: state.isValid.value
      })
    ) {
      return [h('div', { class: this.classes?.value.actions }, slotContent)]
    }

    if (this.props.showActions === false) {
      return []
    }

    const actionNodes = this.item.callInstance('actions', item => item.render(), [])

    if (actionNodes.length > 0) {
      return actionNodes
    }

    const text = this.item.i('text')
    return [
      h(
        'div',
        { class: this.classes?.value.actions },
        [
          this.renderButton({
            key: 'cancel',
            label: text.cancel,
            disabled: Boolean(this.props.disabled),
            onClick: () => state.cancel()
          }, 'cancel'),
          this.renderButton({
            key: 'confirm',
            label: this.props.range ? text.save : text.ok,
            disabled: Boolean(this.props.disabled || this.props.readonly || !state.isValid.value),
            onClick: () => state.confirm()
          }, 'confirm')
        ]
      )
    ]
  }

  /**
   * Renders a single header value or placeholder span.
   *
   * Рендерит одиночный текстовый сегмент значения или заглушки в заголовке.
   * @param segment formatted segment / отформатированный сегмент
   * @returns span VNode / VNode элемента span
   */
  renderSegment(segment: DatePickerDisplaySegment): VNode {
    return h(
      'span',
      {
        class: segment.isPlaceholder ? this.classes?.value.headerPlaceholder : undefined
      },
      segment.text
    )
  }

  /**
   * Renders a connected Input sub-component or a native date input fallback.
   *
   * Рендерит подключённый субкомпонент Input или нативное поле date.
   * @param value current input text value / текущее текстовое значение
   * @param label accessible field label / доступная подпись поля
   * @param attrs extra forwarded attributes / дополнительные атрибуты
   * @param onInput handler called with updated string value / обработчик изменения строки
   * @returns input VNode / VNode поля ввода
   */
  renderDateInput(
    value: string,
    label: string | undefined,
    attrs: Record<string, unknown> | undefined,
    onInput: (nextValue: string) => void
  ): VNode {
    const merged = mergeProps(
      attrs ?? {},
      {
        'class': this.classes?.value.input,
        'type': 'date',
        label,
        'modelValue': value,
        'disabled': this.props.disabled,
        'readonly': this.props.readonly,
        'onUpdate:modelValue': (next: unknown) => onInput(typeof next === 'string' ? next : '')
      }
    )
    const rendered = this.components?.renderOne('input', merged)

    if (rendered) {
      return rendered
    }

    return h('input', {
      'class': this.classes?.value.input,
      'type': 'date',
      value,
      'aria-label': label,
      'disabled': Boolean(this.props.disabled),
      'readonly': Boolean(this.props.readonly),
      'onInput': (event: Event) => onInput((event.target as HTMLInputElement).value)
    })
  }

  /**
   * Renders a connected Button sub-component or a native button fallback.
   *
   * Рендерит подключённый субкомпонент Button или нативную кнопку.
   * @param attrs button attributes / атрибуты кнопки
   * @param index optional compMod group key / необязательный ключ группы compMod
   * @returns button VNode / VNode кнопки
   */
  renderButton(
    attrs: Record<string, unknown>,
    index?: string
  ): VNode {
    const merged = mergeProps(
      (this.props.buttonAttrs ?? {}) as Record<string, unknown>,
      attrs
    )
    const rendered = this.components?.renderOne('button', merged, undefined, index)

    if (rendered) {
      return rendered
    }

    return h(
      'button',
      mergeProps(merged, { type: 'button' }),
      merged.label !== undefined ? String(merged.label) : undefined
    )
  }

  /**
   * Initializes exposed properties and methods.
   *
   * Инициализирует открытые свойства и методы.
   * @returns exposed API / экспортируемое API
   */
  protected initExpose(): EXPOSE {
    return {
      getValue: () => this.item.i('model').get(),
      getDraftValue: () => this.item.i('state').draftValue.value,
      setValue: (value?: CalendarValue) => this.item.i('state').setValue(value),
      clear: () => this.item.i('state').clear(),
      confirm: () => this.item.i('state').confirm(),
      cancel: () => this.item.i('state').cancel(),
      setMode: (mode: DatePickerMode) => this.item.i('state').setMode(mode),
      toggleMode: () => this.item.i('state').toggleMode()
    } as EXPOSE
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        bars: this.naming.getSubClass('bars'),
        header: this.naming.getSubClass('header'),
        headerInfo: this.naming.getSubClass('headerInfo'),
        headerTitle: this.naming.getSubClass('headerTitle'),
        headerValue: this.naming.getSubClass('headerValue'),
        headerPlaceholder: this.naming.getSubClass('headerPlaceholder'),
        headerSeparator: this.naming.getSubClass('headerSeparator'),
        headerAction: this.naming.getSubClass('headerAction'),
        body: this.naming.getSubClass('body'),
        calendar: this.naming.getSubClass('calendar'),
        inputs: this.naming.getSubClass('inputs'),
        input: this.naming.getSubClass('input'),
        actions: this.naming.getSubClass('actions')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the DatePicker panel with optional bars, summary header, animated body, and actions.
   *
   * Рендерит панель DatePicker с опциональной панелью bars, заголовком, телом и действиями.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.item.callInstance('bars', item => item.render(undefined, { class: this.classes?.value.bars }), []),
        ...this.renderHeader(),
        this.renderBody(),
        ...this.renderFooter()
      ]
    )
  }
}
