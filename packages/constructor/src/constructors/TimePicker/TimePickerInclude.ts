import { mergeProps } from 'vue'
import type { ConstrBind, ConstrEmit, DesignComponents, DesignName } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  ComponentIncludeExposeItem,
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type {
  TimePickerComponentInclude,
  TimePickerEmitsInclude,
  TimePickerEvent,
  TimePickerExposeInclude,
  TimePickerMode,
  TimePickerPropsInclude,
  TimePickerView
} from './basicTypes'
import type { TimePickerProps } from './props'
import type { TimePickerSlots } from './types'

/**
 * Class for embedding TimePicker inside other constructors.
 *
 * Класс для встраивания TimePicker в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child TimePicker properties type / тип свойств дочернего TimePicker
 */
export class TimePickerInclude<
  Props extends TimePickerPropsInclude = TimePickerPropsInclude,
  PropsExtra extends TimePickerProps = TimePickerProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    TimePickerExposeInclude,
    TimePickerSlots
  > {
  /** Exposed methods proxied from TimePicker / Методы, проксируемые из TimePicker */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getValue' },
    { name: 'getDraftValue' },
    { name: 'setValue' },
    { name: 'clear' },
    { name: 'confirm' },
    { name: 'cancel' },
    { name: 'setMode' },
    { name: 'toggleMode' },
    { name: 'setView' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'timePicker'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'timePickerAttrs'

  /**
   * Constructor for TimePickerInclude.
   *
   * Конструктор для TimePickerInclude.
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
    components?: DesignComponents<TimePickerComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<TimePickerEmitsInclude>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Forwards input events to the parent emitter.
   *
   * Пробрасывает событие input в эмиттер родителя.
   * @param event time payload / данные времени
   * @param value draft value / черновое значение
   */
  protected readonly onInput = (event: TimePickerEvent, value: string | undefined): void => {
    this.emits?.('input', event, value)
  }

  /**
   * Forwards change events to the parent emitter.
   *
   * Пробрасывает событие change в эмиттер родителя.
   * @param event time payload / данные времени
   * @param value committed value / подтверждённое значение
   */
  protected readonly onChange = (event: TimePickerEvent, value: string | undefined): void => {
    this.emits?.('change', event, value)
  }

  /**
   * Forwards confirm events to the parent emitter.
   *
   * Пробрасывает событие confirm в эмиттер родителя.
   * @param value confirmed value / подтверждённое значение
   */
  protected readonly onConfirm = (value: string | undefined): void => {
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
  protected readonly onModeChange = (mode: TimePickerMode): void => {
    this.emits?.('modeChange', mode)
  }

  /**
   * Forwards viewChange events to the parent emitter.
   *
   * Пробрасывает событие viewChange в эмиттер родителя.
   * @param view edited unit / редактируемая единица
   */
  protected readonly onViewChange = (view: TimePickerView): void => {
    this.emits?.('viewChange', view)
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
      onInput: this.onInput,
      onChange: this.onChange,
      onConfirm: this.onConfirm,
      onCancel: this.onCancel,
      onModeChange: this.onModeChange,
      onViewChange: this.onViewChange
    }) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): TimePickerExposeInclude {
    return {
      ...super.toExpose(),
      getTimePickerElement: () => this.element.value
    }
  }
}
