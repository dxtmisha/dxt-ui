import { h, mergeProps, nextTick, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { TimePickerMode, TimePickerView } from './basicTypes'
import { TimePicker } from './TimePicker'

import type { TimePickerPropsBasic } from './props'
import type {
  TimePickerClasses,
  TimePickerComponents,
  TimePickerEmits,
  TimePickerExpose,
  TimePickerSlots
} from './types'

/**
 * TimePickerDesign rendering and composition class.
 *
 * Класс рендеринга и композиции TimePickerDesign.
 */
export class TimePickerDesign<
  COMP extends TimePickerComponents,
  EXPOSE extends TimePickerExpose,
  CLASSES extends TimePickerClasses,
  P extends TimePickerPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    TimePickerEmits,
    EXPOSE,
    TimePickerSlots,
    CLASSES,
    P
  > {
  /** TimePicker logic orchestrator / Логический оркестратор TimePicker */
  protected readonly item: TimePicker

  /**
   * Constructor for TimePickerDesign.
   *
   * Конструктор для TimePickerDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TimePickerEmits, P>,
    ItemConstructor: typeof TimePicker = TimePicker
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
   * Renders the header with the title, the chosen time and the input mode toggle.
   *
   * Рендерит заголовок с названием, выбранным временем и переключателем режима ввода.
   * @returns array with the header VNode or empty array / массив с VNode заголовка или пустой массив
   */
  readonly renderHeader = (): VNode[] => {
    if (this.props.showHeader === false) {
      return []
    }

    const display = this.item.i('display')
    const state = this.item.i('state')
    const slotContent: VNode[] = []

    if (this.initSlot('header', slotContent, { title: display.title, value: state.value })) {
      return [h('div', { class: this.classes?.value.header }, slotContent)]
    }

    const text = this.item.i('text')
    const formattedValue = display.formattedValue.value
    const children: VNode[] = [
      h(
        'div',
        { class: this.classes?.value.headerInfo },
        [
          h('div', { class: this.classes?.value.headerTitle }, display.title),
          h('div', { class: this.classes?.value.headerValue }, [
            // The direction follows the text, so AM stays after the time in right-to-left pages
            h(
              'span',
              {
                class: formattedValue ? undefined : this.classes?.value.headerPlaceholder,
                dir: 'auto'
              },
              formattedValue ?? text.selectTime
            )
          ])
        ]
      )
    ]

    if (this.props.allowInput !== false) {
      const isInput = state.mode === 'input'

      children.push(
        this.renderButton({
          key: 'modeToggle',
          class: this.classes?.value.headerAction,
          icon: isInput ? this.props.iconClock : this.props.iconEdit,
          disabled: Boolean(this.props.disabled),
          ...this.item.ariaToggle,
          onClick: this.onToggle
        }, 'modeToggle')
      )
    }

    return [h('div', { class: this.classes?.value.header }, children)]
  }

  /**
   * Renders the time units and the period switch.
   *
   * Рендерит единицы времени и переключатель периода.
   * @returns selector VNode / VNode селектора
   */
  readonly renderSelector = (): VNode => {
    return h(
      'div',
      { class: this.classes?.value.selector },
      [
        ...this.item.i('clockInput').render(),
        ...this.renderPeriod()
      ]
    )
  }

  /**
   * Renders the AM/PM switch for the 12-hour format.
   *
   * Рендерит переключатель AM/PM для 12-часового формата.
   * @returns array of VNodes / массив VNode
   */
  readonly renderPeriod = (): VNode[] => {
    const state = this.item.i('state')

    return this.item.callInstance('clockPeriod', item => item.is && !this.item.i('display').is24()
      ? item.render(undefined, {
          'class': this.classes?.value.period,
          'modelValue': state.period,
          'orientation': this.item.i('display').periodOrientation,
          'disabled': this.props.disabled,
          'readonly': this.props.readonly,
          'onUpdate:modelValue': (period?: ClockPeriodType) => state.setPeriod(period)
        })
      : [], [])
  }

  /**
   * Renders the clock dial of the edited unit in dial mode.
   *
   * Рендерит циферблат редактируемой единицы в режиме циферблата.
   * @returns array of VNodes / массив VNode
   */
  readonly renderDial = (): VNode[] => {
    const state = this.item.i('state')

    if (state.mode !== 'dial') {
      return []
    }

    const display = this.item.i('display')

    return this.item.i('clockDial').render(undefined, {
      class: this.classes?.value.dial,
      ...this.item.ariaDial,
      type: display.dialType,
      modelValue: display.dialValue,
      disabledValues: display.isDisabledDialValue,
      disabled: this.props.disabled,
      readonly: this.props.readonly,
      onInputLite: this.item.onDialInput,
      onPickLite: this.item.onDialPick
    })
  }

  /**
   * Renders the footer slot or the default confirmation actions.
   *
   * Рендерит слот footer или кнопки подтверждения.
   * @returns array of footer VNodes / массив VNode подвала
   */
  readonly renderFooter = (): VNode[] => {
    const state = this.item.i('state')
    const slotContent: VNode[] = []

    if (
      this.initSlot('footer', slotContent, {
        confirm: () => state.confirm(),
        cancel: () => state.cancel(),
        isValid: state.isValid()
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
            label: text.ok,
            disabled: Boolean(this.props.disabled || this.props.readonly || !state.isValid()),
            onClick: () => state.confirm()
          }, 'confirm')
        ]
      )
    ]
  }

  /**
   * Renders a connected Button sub-component or a native button fallback.
   *
   * Рендерит подключённый субкомпонент Button или нативную кнопку.
   * @param attrs button attributes / атрибуты кнопки
   * @param index compMod group key / ключ группы compMod
   * @returns button VNode / VNode кнопки
   */
  renderButton(
    attrs: Record<string, unknown>,
    index: string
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
      getDraftValue: () => this.item.i('state').value,
      setValue: (value?: string) => this.item.i('state').setValue(value),
      clear: () => this.item.i('state').clear(),
      confirm: () => this.item.i('state').confirm(),
      cancel: () => this.item.i('state').cancel(),
      setMode: (mode: TimePickerMode) => this.item.i('state').setMode(mode),
      toggleMode: () => this.item.i('state').toggleMode(),
      setView: (view: TimePickerView) => this.item.i('state').setView(view)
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
        headerAction: this.naming.getSubClass('headerAction'),
        content: this.naming.getSubClass('content'),
        selector: this.naming.getSubClass('selector'),
        clockInput: this.naming.getSubClass('clockInput'),
        period: this.naming.getSubClass('period'),
        dial: this.naming.getSubClass('dial'),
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
   * Renders the TimePicker panel.
   *
   * Рендерит панель TimePicker.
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
        h(
          'div',
          { class: this.classes?.value.content },
          [
            this.renderSelector(),
            ...this.renderDial()
          ]
        ),
        ...this.renderFooter()
      ]
    )
  }

  /**
   * Toggles the mode and moves focus to the first field of the input mode.
   *
   * Переключает режим и переводит фокус на первое поле режима ввода.
   */
  protected readonly onToggle = (): void => {
    const state = this.item.i('state')

    state.toggleMode()

    if (state.mode === 'input') {
      nextTick(() => this.item.i('clockInput').expose.focus(state.view))
    }
  }
}
