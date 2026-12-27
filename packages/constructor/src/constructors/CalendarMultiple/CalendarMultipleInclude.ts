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
  CalendarMultipleComponentInclude,
  CalendarMultipleEmitsInclude,
  CalendarMultipleExposeInclude,
  CalendarMultiplePropsInclude,
  CalendarMultipleResolvedLayout
} from './basicTypes'
import type { CalendarMultipleProps } from './props'
import type { CalendarMultipleSlots } from './types'

/**
 * Class for embedding CalendarMultiple inside other constructors.
 *
 * Класс для встраивания CalendarMultiple в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child CalendarMultiple properties type / тип свойств дочернего CalendarMultiple
 */
export class CalendarMultipleInclude<
  Props extends CalendarMultiplePropsInclude = CalendarMultiplePropsInclude,
  PropsExtra extends CalendarMultipleProps = CalendarMultipleProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarMultipleExposeInclude,
    CalendarMultipleSlots
  > {
  /** Exposed methods proxied from CalendarMultiple / Методы, проксируемые из CalendarMultiple */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getValue' },
    { name: 'getViewDate' },
    { name: 'getResolvedLayout' },
    { name: 'setValue' },
    { name: 'clear' },
    { name: 'setViewDate' },
    { name: 'previousMonth' },
    { name: 'nextMonth' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarMultiple'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'calendarMultipleAttrs'

  /**
   * Constructor for CalendarMultipleInclude.
   *
   * Конструктор для CalendarMultipleInclude.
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
    components?: DesignComponents<CalendarMultipleComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<CalendarMultipleEmitsInclude>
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
   * Forwards layoutChange events to the parent emitter.
   *
   * Пробрасывает событие layoutChange в эмиттер родителя.
   * @param layout resolved layout / вычисленная раскладка
   */
  protected readonly onLayoutChange = (layout: CalendarMultipleResolvedLayout): void => {
    this.emits?.('layoutChange', layout)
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
      onLayoutChange: this.onLayoutChange
    }) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): CalendarMultipleExposeInclude {
    return {
      ...super.toExpose(),
      getCalendarMultipleElement: () => this.element.value
    }
  }
}
