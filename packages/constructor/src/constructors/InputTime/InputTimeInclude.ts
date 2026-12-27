import { mergeProps } from 'vue'
import type { ConstrBind, ConstrEmit, DesignComponents, DesignName } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  ComponentIncludeExposeItem,
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type {
  InputTimeComponentInclude,
  InputTimeEmitsInclude,
  InputTimeExposeInclude,
  InputTimePropsInclude
} from './basicTypes'
import type { InputTimeProps } from './props'
import type { InputTimeSlots } from './types'

/**
 * Class for embedding InputTime inside other constructors.
 *
 * Класс для встраивания InputTime в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child InputTime properties type / тип свойств дочернего InputTime
 */
export class InputTimeInclude<
  Props extends InputTimePropsInclude = InputTimePropsInclude,
  PropsExtra extends InputTimeProps = InputTimeProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    InputTimeExposeInclude,
    InputTimeSlots
  > {
  /** Exposed methods proxied from InputTime / Методы, проксируемые из InputTime */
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
  protected override readonly name = 'inputTime'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'inputTimeAttrs'

  /**
   * Constructor for InputTimeInclude.
   *
   * Конструктор для InputTimeInclude.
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
    components?: DesignComponents<InputTimeComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<InputTimeEmitsInclude>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Forwards confirm events to the parent emitter.
   *
   * Пробрасывает событие confirm в эмиттер родителя.
   * @param value confirmed time / подтверждённое время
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
  protected override toExpose(): InputTimeExposeInclude {
    return {
      ...super.toExpose(),
      getInputTimeElement: () => this.element.value
    }
  }
}
