import { h, type VNode, type VNodeArrayChildren } from 'vue'
import { type DesignName, isFilledOrNumber } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import type { TextInclude } from '../../classes/TextInclude'
import type { SkeletonInclude } from '../Skeleton'

import type { SnippetProps } from './props'
import type { SnippetSlots } from './types'

/**
 * Renders the value of Snippet as code or as plain text.
 *
 * Рендерит значение Snippet как код или как обычный текст.
 */
export class SnippetContent {
  /**
   * Constructor for initializing SnippetContent.
   *
   * Конструктор для инициализации SnippetContent.
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param skeleton function returning skeleton include / функция, возвращающая менеджер скелетона
   * @param text function returning text include / функция, возвращающая менеджер текстов
   * @param slots object for working with slots / объект для работы со слотами
   */
  constructor(
    protected readonly props: Readonly<SnippetProps>,
    protected readonly naming: DesignName,
    protected readonly skeleton: () => SkeletonInclude | undefined,
    protected readonly text: () => TextInclude,
    protected readonly slots?: SnippetSlots
  ) {
  }

  /**
   * Renders the content element.
   *
   * Рендерит элемент содержимого.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  render(): VNode[] {
    const properties = {
      key: 'content',
      class: {
        [this.naming.getSubClass('content')]: true,
        ...this.skeleton()?.classes
      }
    }

    if (this.props.code) {
      return [
        h(
          'pre',
          {
            ...properties,
            ...AriaStaticInclude.role('group'),
            ...AriaStaticInclude.label(this.text().codeSample),
            dir: 'ltr',
            tabindex: '0',
            translate: 'no'
          },
          [h('code', this.renderValue())]
        )
      ]
    }

    return [h('div', { ...properties, dir: 'auto' }, this.renderValue())]
  }

  /**
   * Returns the children of the content element.
   *
   * Возвращает дочерние элементы содержимого.
   * @returns slot content or the value / содержимое слота или значение
   */
  protected renderValue(): VNodeArrayChildren {
    if (this.slots?.default) {
      return [
        this.slots.default({
          code: Boolean(this.props.code),
          value: this.props.value
        })
      ]
    }

    return isFilledOrNumber(this.props.value) ? [String(this.props.value)] : []
  }
}
