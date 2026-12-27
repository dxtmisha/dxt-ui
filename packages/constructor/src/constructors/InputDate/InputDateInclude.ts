import { mergeProps } from 'vue'
import type { ConstrBind, ConstrEmit, DesignComponents, DesignName } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  ComponentIncludeExposeItem,
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type { CalendarValue } from '../Calendar'
import type {
  InputDateComponentInclude,
  InputDateEmitsInclude,
  InputDateExposeInclude,
  InputDatePropsInclude
} from './basicTypes'
import type { InputDateProps } from './props'
import type { InputDateSlots } from './types'

/**
 * Class for embedding InputDate inside other constructors.
 *
 * Класс для встраивания InputDate в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child InputDate properties type / тип свойств дочернего InputDate
 */
export class InputDateInclude<
  Props extends InputDatePropsInclude = InputDatePropsInclude,
  PropsExtra extends InputDateProps = InputDateProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    InputDateExposeInclude,
    InputDateSlots
  > {
  /** Exposed methods proxied from InputDate / Методы, проксируемые из InputDate */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getValue' },
    { name: 'setValue' },
    { name: 'clear' },
    { name: 'isChanged', type: 'boolean' },
    { name: 'checkValidity', type: 'boolean' },
    { name: 'getValidationMessage' },
    { name: 'toFocus' },
    { name: 'getOpen', type: 'boolean' },
    { name: 'toOpen' },
    { name: 'toClose' },
    { name: 'toggle' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'inputDate'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'inputDateAttrs'

  /**
   * Constructor for InputDateInclude.
   *
   * Конструктор для InputDateInclude.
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
    components?: DesignComponents<InputDateComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<InputDateEmitsInclude>
  ) {
    super(props, naming, components, extra, index)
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
      onConfirm: this.onConfirm,
      onCancel: this.onCancel
    }) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Extends exposed API with direct element access.
   *
   * Дополняет экспортируемое API прямым доступом к элементу.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): InputDateExposeInclude {
    return {
      ...super.toExpose(),
      getInputDateElement: () => this.element.value
    }
  }
}
