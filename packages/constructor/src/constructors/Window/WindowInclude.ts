// ai-none

import { mergeProps } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type DesignComponents,
  type DesignName,
  type NormalOrPromise
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { ModelInclude } from '../../classes/ModelInclude'

import type {
  ComponentIncludeExposeItem,
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type {
  WindowComponentInclude,
  WindowEmitOptions,
  WindowEmitsInclude,
  WindowExposeInclude,
  WindowPropsInclude
} from './basicTypes'
import type { WindowSlots } from './types'
import type { WindowProps } from './props'

/**
 * WindowInclude class provides functionality for working with the Window component.
 * It manages the reactive bindings, rendering, and expose API of the window component.
 *
 * Класс WindowInclude предоставляет функциональность для работы с компонентом Window.
 * Он управляет реактивными привязками, рендерингом и экспортируемым API компонента окна.
 */
export class WindowInclude<
  Props extends WindowPropsInclude = WindowPropsInclude,
  PropsExtra extends WindowProps = WindowProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    WindowExposeInclude,
    WindowSlots
  > {
  /** List of exposed methods from the Window sub-component / Список экспортируемых методов субкомпонента Window */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getId' },
    { name: 'getOpen', type: 'boolean' },
    { name: 'getControl' },

    { name: 'setOpen' },
    { name: 'toOpen' },
    { name: 'toClose' },
    { name: 'toggle' }
  ]

  /** Component sub-name / Дополнительное имя компонента */
  protected override readonly name = 'window'
  /** Property name for attributes / Имя свойства для атрибутов */
  protected override readonly propsAttrsName = 'windowAttrs'

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input parameter / входной параметр
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param extra additional parameter or property name / дополнительный параметр или имя свойства
   * @param index index identifier / идентификатор индекса
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param ariaLabelledby identifier for the label / идентификатор для метки
   * @param ariaDescribedby identifier for the description / идентификатор для описания
   * @param model model include getter / геттер экземпляра для управления состоянием открытия модального окна
   */
  constructor(
    props: ComponentIncludeProps<Props>,
    naming: DesignName,
    components?: DesignComponents<WindowComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<WindowEmitsInclude>,
    protected readonly ariaLabelledby?: string,
    protected readonly ariaDescribedby?: string,
    protected readonly model?: () => ModelInclude<boolean>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Returns preparation result.
   *
   * Возвращает результат подготовки.
   * @returns preparation hook result / результат хука подготовки
   */
  protected readonly getPreparation = (): NormalOrPromise<void> | undefined =>
    this.getExtra()?.preparation?.() ?? this.getProps().windowAttrs?.preparation?.()

  /**
   * Returns opening result.
   *
   * Возвращает результат открытия.
   * @returns opening hook result / результат хука открытия
   */
  protected readonly getOpening = (): NormalOrPromise<boolean> =>
    this.getExtra()?.opening?.() ?? this.getProps().windowAttrs?.opening?.() ?? true

  /**
   * Returns closing result.
   *
   * Возвращает результат закрытия.
   * @returns closing hook result / результат хука закрытия
   */
  protected readonly getClosing = (): NormalOrPromise<boolean> =>
    this.getExtra()?.closing?.() ?? this.getProps().windowAttrs?.closing?.() ?? true

  /**
   * Emits 'window' event upward.
   *
   * Поднимает событие 'window' наверх.
   * @param options event payload / параметры события
   */
  protected readonly onWindow = (options: WindowEmitOptions): void => {
    this.model?.().emit(options.open)
    this.emits?.('window', options)
  }

  /**
   * Combines input attributes with internal component bindings.
   *
   * Объединяет входные атрибуты со внутренними привязками компонента.
   * @returns resolved bindings / разрешенные привязки
   */
  protected override toBinds(): Partial<ConstrBind<PropsExtra>> {
    const props = this.getProps()
    const binds = super.toBinds()

    return mergeProps(
      binds,
      {
        ...(props.disabled !== undefined ? { disabled: props.disabled } : {}),
        ...(props.autoClose !== undefined ? { autoClose: props.autoClose } : {}),
        ...(props.disableFocusReturn !== undefined ? { disableFocusReturn: props.disableFocusReturn } : {}),

        preparation: this.getPreparation,
        opening: this.getOpening,
        closing: this.getClosing,

        ...(binds.ariaLabelledby === undefined && this.ariaLabelledby !== undefined ? { ariaLabelledby: this.ariaLabelledby } : {}),
        ...(binds.ariaDescribedby === undefined && this.ariaDescribedby !== undefined ? { ariaDescribedby: this.ariaDescribedby } : {}),

        onWindow: this.onWindow
      }
    ) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Collects and exposes defined proxy methods of the sub-component.
   *
   * Собирает и экспортирует определенные прокси-методы субкомпонента.
   * @returns exposed API object / объект экспортируемого API
   */
  protected override toExpose(): WindowExposeInclude {
    return {
      ...super.toExpose(),
      getWindowElement: () => this.element.value
    }
  }
}
