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
  CalendarSelectComponentInclude,
  CalendarSelectEmitsInclude,
  CalendarSelectExposeInclude,
  CalendarSelectPropsInclude,
  CalendarSelectViewEvent
} from './basicTypes'
import type { CalendarSelectProps } from './props'
import type { CalendarSelectSlots } from './types'

/**
 * Class for embedding CalendarSelect inside other constructors.
 *
 * Класс для встраивания CalendarSelect в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child CalendarSelect properties type / тип свойств дочернего CalendarSelect
 */
export class CalendarSelectInclude<
  Props extends CalendarSelectPropsInclude = CalendarSelectPropsInclude,
  PropsExtra extends CalendarSelectProps = CalendarSelectProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarSelectExposeInclude,
    CalendarSelectSlots
  > {
  /** Exposed methods proxied from CalendarSelect / Методы, проксируемые из CalendarSelect */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getValue' },
    { name: 'getViewDate' },
    { name: 'getViewMode' },
    { name: 'setValue' },
    { name: 'clear' },
    { name: 'setViewDate' },
    { name: 'setViewMode' },
    { name: 'previousMonth' },
    { name: 'nextMonth' },
    { name: 'goToToday' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarSelect'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'calendarSelectAttrs'

  /**
   * Constructor for CalendarSelectInclude.
   *
   * Конструктор для CalendarSelectInclude.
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
    components?: DesignComponents<CalendarSelectComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<CalendarSelectEmitsInclude>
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
   * Forwards viewChange events to the parent emitter.
   *
   * Пробрасывает событие viewChange в эмиттер родителя.
   * @param event view state event payload / данные события состояния просмотра
   */
  protected readonly onViewChange = (event: CalendarSelectViewEvent): void => {
    this.emits?.('viewChange', event)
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
      onViewChange: this.onViewChange
    }) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): CalendarSelectExposeInclude {
    return {
      ...super.toExpose(),
      getCalendarSelectElement: () => this.element.value
    }
  }
}
