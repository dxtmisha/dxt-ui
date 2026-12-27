import { mergeProps } from 'vue'
import type { ConstrBind, ConstrEmit, DesignComponents, DesignName } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  ComponentIncludeExposeItem,
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type { CalendarDayEvent, CalendarValue } from '../Calendar'
import type {
  DatePickerComponentInclude,
  DatePickerEmitsInclude,
  DatePickerExposeInclude,
  DatePickerMode,
  DatePickerPropsInclude
} from './basicTypes'
import type { DatePickerProps } from './props'
import type { DatePickerSlots } from './types'

/**
 * Class for embedding DatePicker inside other constructors.
 *
 * Класс для встраивания DatePicker в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child DatePicker properties type / тип свойств дочернего DatePicker
 */
export class DatePickerInclude<
  Props extends DatePickerPropsInclude = DatePickerPropsInclude,
  PropsExtra extends DatePickerProps = DatePickerProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    DatePickerExposeInclude,
    DatePickerSlots
  > {
  /** Exposed methods proxied from DatePicker / Методы, проксируемые из DatePicker */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getValue' },
    { name: 'getDraftValue' },
    { name: 'setValue' },
    { name: 'clear' },
    { name: 'confirm' },
    { name: 'cancel' },
    { name: 'setMode' },
    { name: 'toggleMode' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'datePicker'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'datePickerAttrs'

  /**
   * Constructor for DatePickerInclude.
   *
   * Конструктор для DatePickerInclude.
   * @param props parent properties / свойства родителя
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index optional unique index / необязательный уникальный индекс
   * @param emits optional parent emitter / необязательный эмиттер родителя
   */
  constructor(
    props: ComponentIncludeProps<Props>,
    naming: DesignName,
    components?: DesignComponents<DatePickerComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<DatePickerEmitsInclude>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Forwards select events to the parent emitter.
   *
   * Пробрасывает событие select в эмиттер родителя.
   * @param event day event payload / данные события дня
   * @param value updated calendar value / обновлённое значение календаря
   */
  protected readonly onSelect = (event: CalendarDayEvent, value: CalendarValue): void => {
    this.emits?.('select', event, value)
  }

  /**
   * Forwards input events to the parent emitter.
   *
   * Пробрасывает событие input в эмиттер родителя.
   * @param event day event payload / данные события дня
   * @param value updated calendar value / обновлённое значение календаря
   */
  protected readonly onInput = (event: CalendarDayEvent, value: CalendarValue): void => {
    this.emits?.('input', event, value)
  }

  /**
   * Forwards change events to the parent emitter.
   *
   * Пробрасывает событие change в эмиттер родителя.
   * @param event day event payload / данные события дня
   * @param value updated calendar value / обновлённое значение календаря
   */
  protected readonly onChange = (event: CalendarDayEvent, value: CalendarValue): void => {
    this.emits?.('change', event, value)
  }

  /**
   * Forwards confirm events to the parent emitter.
   *
   * Пробрасывает событие confirm в эмиттер родителя.
   * @param value confirmed calendar value / подтверждённое значение календаря
   */
  protected readonly onConfirm = (value: CalendarValue): void => {
    this.emits?.('confirm', value)
  }

  /**
   * Forwards cancel events to the parent emitter.
   *
   * Пробрасывает событие cancel в эмиттер родителя.
   */
  protected readonly onCancel = (): void => {
    this.emits?.('cancel')
  }

  /**
   * Forwards modeChange events to the parent emitter.
   *
   * Пробрасывает событие modeChange в эмиттер родителя.
   * @param mode active mode / активный режим
   */
  protected readonly onModeChange = (mode: DatePickerMode): void => {
    this.emits?.('modeChange', mode)
  }

  /**
   * Resolves bindings including event forwarding when an emitter is supplied.
   *
   * Формирует привязки с пробросом событий при наличии эмиттера.
   * @returns resolved bindings / разрешённые привязки
   */
  protected override toBinds(): Partial<ConstrBind<PropsExtra>> {
    const binds = super.toBinds()

    if (!this.emits) {
      return binds
    }

    return mergeProps(binds, {
      onSelect: this.onSelect,
      onInput: this.onInput,
      onChange: this.onChange,
      onConfirm: this.onConfirm,
      onCancel: this.onCancel,
      onModeChange: this.onModeChange
    }) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): DatePickerExposeInclude {
    return {
      ...super.toExpose(),
      getDatePickerElement: () => this.element.value
    }
  }
}
