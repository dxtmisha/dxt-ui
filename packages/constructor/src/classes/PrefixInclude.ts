import { type VNode, type VNodeArrayChildren } from 'vue'
import {
  type DesignName,
  executeFunctionRef,
  getElementId,
  isFilledOrNumber,
  isFunction,
  type RefOrNormalOrFunction,
  render
} from '@dxtmisha/functional'

import { SkeletonInclude, type SkeletonPropsInclude } from '../constructors/Skeleton'

import type { PrefixProps, PrefixSlots } from '../types/prefixTypes'

/**
 * Class for managing the state, identification, and rendering of the component's prefix element.
 * It handles checking if the prefix has content from props or slots, resolving its unique ID,
 * and generating the prefix virtual DOM node.
 *
 * Класс для управления состоянием, идентификацией и рендерингом элемента префикса (prefix) компонента.
 * Он проверяет наличие содержимого префикса из свойств или слотов, разрешает его уникальный ID
 * и генерирует виртуальный узел DOM префикса.
 */
export class PrefixInclude {
  /**
   * Checks whether prefix content is present in properties or slots.
   *
   * Проверяет наличие содержимого префикса в свойствах или слотах.
   * @param props prefix properties / свойства префикса
   * @param slots prefix slots / слоты префикса
   * @returns true if prefix is present / true, если префикс присутствует
   */
  static is(
    props?: Readonly<PrefixProps>,
    slots?: PrefixSlots
  ): boolean {
    return isFilledOrNumber(props?.prefix) || isFunction(slots?.prefix)
  }

  /** Default element identifier / Идентификатор элемента по умолчанию */
  protected readonly elementIdDefault = getElementId()

  /**
   * Constructor for initializing PrefixInclude properties.
   *
   * Конструктор для инициализации свойств PrefixInclude.
   * @param props input property / входное свойство
   * @param naming component naming helper / помощник именования компонента
   * @param slots object for working with slots / объект для работы со слотами
   * @param skeleton optional skeleton for loading state / необязательный скелетон для состояния загрузки
   */
  constructor(
    protected readonly props: RefOrNormalOrFunction<Readonly<PrefixProps & SkeletonPropsInclude>>,
    protected readonly naming: DesignName,
    protected readonly slots?: PrefixSlots,
    protected readonly skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>
  ) {
  }

  /**
   * Returns true if the prefix is filled.
   *
   * Возвращает true, если prefix заполнен.
   * @returns checking state / состояние проверки
   */
  get is(): boolean {
    return PrefixInclude.is(this.getProps(), this.slots)
  }

  /**
   * Unique identifier.
   *
   * Уникальный идентификатор.
   * @returns unique identifier string / строка уникального идентификатора
   */
  get id(): string {
    return this.getProps().prefixId || this.elementIdDefault
  }

  /**
   * Returns the identifier if the element exists.
   *
   * Возвращает идентификатор, если элемент существует.
   * @returns unique identifier or empty string / уникальный идентификатор или пустая строка
   */
  get describedby(): string {
    if (this.is) {
      return this.id
    }

    return ''
  }

  /**
   * Renders prefix element with content from props or slots.
   *
   * Отображает элемент prefix с содержимым из props или slots.
   * @returns list of virtual nodes / список виртуальных узлов
   */
  render(): VNode[] {
    if (!this.is) {
      return []
    }

    const props = this.getProps()
    const children: VNodeArrayChildren = []

    if (isFilledOrNumber(props.prefix)) {
      children.push(props.prefix)
    }

    if (isFunction(this.slots?.prefix)) {
      children.push(this.slots.prefix({}))
    }

    if (children.length > 0) {
      const skeleton = this.getSkeleton()

      return [
        render(
          'div',
          {
            'id': this.id,
            'class': {
              [this.naming.getSubClass('prefix')]: true,
              ...skeleton?.classes
            },
            'data-event-type': 'prefix'
          },
          children,
          'prefix'
        )
      ]
    }

    return []
  }

  /**
   * Returns properties resolving functions or refs if needed.
   *
   * Возвращает свойства, разрешая функции или ссылки при необходимости.
   * @returns resolved prefix properties / разрешённые свойства префикса
   */
  protected getProps(): Readonly<PrefixProps & SkeletonPropsInclude> {
    return executeFunctionRef(this.props)
  }

  /**
   * Returns the skeleton instance if skeleton mode is active.
   *
   * Возвращает экземпляр скелетона, если режим скелетона активен.
   * @returns skeleton instance or undefined / экземпляр скелетона или undefined
   */
  protected getSkeleton(): SkeletonInclude | undefined {
    if (SkeletonInclude.is(this.getProps())) {
      return executeFunctionRef(this.skeleton)
    }

    return undefined
  }
}
