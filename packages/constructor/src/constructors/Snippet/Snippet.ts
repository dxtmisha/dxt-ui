import {
  type ConstrItems,
  DesignLogicAbstract,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { ButtonInclude } from '../Button'
import { SkeletonInclude } from '../Skeleton'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import { SnippetContent } from './SnippetContent'
import { SnippetEvent } from './SnippetEvent'
import { SnippetStatus } from './SnippetStatus'

import type { SnippetProps } from './props'
import type {
  SnippetComponents,
  SnippetEmits,
  SnippetSlots
} from './types'

/** Snippet dependency constructors type / Тип конструкторов зависимостей Snippet */
export type SnippetConstructors = {
  /** Copy button constructor / Конструктор кнопки копирования */
  button: typeof ButtonInclude
  /** Content renderer constructor / Конструктор рендерера содержимого */
  content: typeof SnippetContent
  /** Copy event handler constructor / Конструктор обработчика копирования */
  event: typeof SnippetEvent
  /** Skeleton constructor of the content / Конструктор скелетона содержимого */
  skeleton: typeof SkeletonInclude
  /** Skeleton constructor of the root background / Конструктор скелетона фона корневого элемента */
  skeletonBackground: typeof SkeletonInclude
  /** Live region constructor / Конструктор живой области */
  status: typeof SnippetStatus
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * Snippet orchestrator class for a value with a copy button.
 *
 * Класс-оркестратор Snippet для значения с кнопкой копирования.
 */
export class Snippet extends DesignLogicAbstract<
  HTMLDivElement,
  SnippetComponents,
  SnippetEmits,
  SnippetSlots,
  SnippetProps,
  SnippetConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SnippetConstructors> = {
    button: {
      item: ButtonInclude,
      canCreate: () => this.isCopyable(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          icon: this.i('event').isCopied() ? this.props.iconCopied : this.props.iconCopy,
          ...(this.props.isSkeleton ? { isSkeleton: true } : {}),
          onClick: this.i('event').copy,
          ...AriaStaticInclude.label(this.i('text').copy)
        })
      ]
    },
    content: {
      item: SnippetContent,
      parameters: () => [
        this.props,
        this.naming,
        () => this.callInstance('skeleton', item => item),
        () => this.i('text'),
        this.slots
      ]
    },
    event: {
      item: SnippetEvent,
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classTextVariant']
      ]
    },
    skeletonBackground: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    },
    status: {
      item: SnippetStatus,
      parameters: () => [
        this.naming,
        () => this.i('event'),
        () => this.i('text')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Checks whether there is a value to copy.
   *
   * Проверяет, есть ли значение для копирования.
   * @returns true if the value is filled / true, если значение заполнено
   */
  isCopyable(): boolean {
    return isFilledOrNumber(this.props.value)
  }
}
