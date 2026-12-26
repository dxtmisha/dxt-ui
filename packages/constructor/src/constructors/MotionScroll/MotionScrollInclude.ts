import { mergeProps } from 'vue'
import type { ConstrBind, ConstrEmit, DesignComponents, DesignName } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  ComponentIncludeExposeItem,
  ComponentIncludeExtra,
  ComponentIncludeProps
} from '../../types/componentInclude'
import type {
  MotionScrollComponentInclude,
  MotionScrollEmitsInclude,
  MotionScrollEvent,
  MotionScrollExposeInclude,
  MotionScrollPropsInclude
} from './basicTypes'
import type { MotionScrollProps } from './props'
import type { MotionScrollSlots } from './types'

/**
 * Class for embedding MotionScroll inside other constructors.
 *
 * Класс для встраивания MotionScroll в другие конструкторы.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child MotionScroll properties type / тип свойств дочернего MotionScroll
 */
export class MotionScrollInclude<
  Props extends MotionScrollPropsInclude = MotionScrollPropsInclude,
  PropsExtra extends MotionScrollProps = MotionScrollProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    MotionScrollExposeInclude,
    MotionScrollSlots
  > {
  /** Methods exposed from the embedded MotionScroll instance / Методы, проксируемые из встроенного MotionScroll */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'getPage', type: 'number', defaultValue: 0 },
    { name: 'isAtMin', type: 'boolean' },
    { name: 'isAtMax', type: 'boolean' },
    { name: 'setPage' },
    { name: 'scrollToPage' },
    { name: 'scrollToTop' },
    { name: 'scrollToBottom' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'motionScroll'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'motionScrollAttrs'

  /**
   * Constructor for MotionScrollInclude.
   *
   * Конструктор для MotionScrollInclude.
   * @param props parent component properties / свойства родительского компонента
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param extra extra attributes or factory / дополнительные атрибуты или фабрика
   * @param index optional unique index / необязательный уникальный индекс
   * @param emits optional parent emitter forwarding scroll events / необязательный эмиттер родителя для проброса событий прокрутки
   */
  constructor(
    props: ComponentIncludeProps<Props>,
    naming: DesignName,
    components?: DesignComponents<MotionScrollComponentInclude, Props>,
    extra?: ComponentIncludeExtra<PropsExtra>,
    index?: string,
    protected readonly emits?: ConstrEmit<MotionScrollEmitsInclude>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Forwards pageChange events to the parent emitter.
   *
   * Пробрасывает событие pageChange в эмиттер родителя.
   * @param event scroll transition event / событие перехода прокрутки
   */
  protected readonly onPageChange = (event: MotionScrollEvent): void => {
    this.emits?.('pageChange', event)
  }

  /**
   * Forwards reachTop events to the parent emitter.
   *
   * Пробрасывает событие reachTop в эмиттер родителя.
   * @param event scroll transition event / событие перехода прокрутки
   */
  protected readonly onReachTop = (event: MotionScrollEvent): void => {
    this.emits?.('reachTop', event)
  }

  /**
   * Forwards reachBottom events to the parent emitter.
   *
   * Пробрасывает событие reachBottom в эмиттер родителя.
   * @param event scroll transition event / событие перехода прокрутки
   */
  protected readonly onReachBottom = (event: MotionScrollEvent): void => {
    this.emits?.('reachBottom', event)
  }

  /**
   * Resolves bindings including event forwarding when a parent emitter is supplied.
   *
   * Формирует привязки с пробросом событий при наличии родительского эмиттера.
   * @returns resolved bindings / разрешённые привязки
   */
  protected override toBinds(): Partial<ConstrBind<PropsExtra>> {
    const binds = super.toBinds()

    if (!this.emits) {
      return binds
    }

    return mergeProps(binds, {
      onPageChange: this.onPageChange,
      onReachTop: this.onReachTop,
      onReachBottom: this.onReachBottom
    }) as Partial<ConstrBind<PropsExtra>>
  }

  /**
   * Extends exposed proxy methods with direct access to the MotionScroll component instance.
   *
   * Дополняет экспортируемые прокси-методы прямым доступом к экземпляру компонента MotionScroll.
   * @returns exposed include API / экспортируемое API включения
   */
  protected override toExpose(): MotionScrollExposeInclude {
    return {
      ...super.toExpose(),
      getMotionScrollElement: () => this.element.value
    }
  }
}
