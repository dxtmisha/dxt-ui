import { ref } from 'vue'
import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  getElementId,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'
import { SkeletonInclude } from '../Skeleton'

import { TableOfContentsScroll } from './TableOfContentsScroll'

import type { TableOfContentsItem } from './basicTypes'
import type { TableOfContentsProps } from './props'
import type { TableOfContentsComponents, TableOfContentsEmits, TableOfContentsSlots } from './types'

/** TableOfContents dependency constructors type / Тип конструкторов зависимостей TableOfContents */
export type TableOfContentsConstructors = {
  /** Scroll follower constructor / Конструктор отслеживания прокрутки */
  scroll: typeof TableOfContentsScroll
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * TableOfContents orchestrator: links to the headings of an article with the current one highlighted.
 *
 * Оркестратор TableOfContents: ссылки на заголовки статьи с подсветкой текущего.
 */
export class TableOfContents extends DesignLogicAbstract<
  HTMLDivElement,
  TableOfContentsComponents,
  TableOfContentsEmits,
  TableOfContentsSlots,
  TableOfContentsProps,
  TableOfContentsConstructors
> {
  /** Identifier of the title / Идентификатор заголовка */
  readonly titleId: string = getElementId()

  /** Heading found by scrolling or chosen by a click / Заголовок, найденный по прокрутке или выбранный кликом */
  protected readonly current = ref<string>()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TableOfContentsConstructors> = {
    scroll: {
      item: TableOfContentsScroll,
      conditions: () => !this.props.observeHide,
      parameters: () => [
        this.props,
        (id: string) => {
          if (!this.props.observeHide) {
            this.setSelected(id)
          }
        }
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText']),
    text: TextInclude.getConstrItem(this.props)
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return isFilled(this.props.label) || this.slots?.label
      ? AriaStaticInclude.labelledby(this.titleId)
      : AriaStaticInclude.label(this.i('text').tableOfContents)
  }

  /** Identifier of the current heading / Идентификатор текущего заголовка */
  getSelected(): string | undefined {
    return this.props.selected ?? this.current.value
  }

  /**
   * Makes the heading current.
   *
   * Делает заголовок текущим.
   * @param id identifier of the heading / идентификатор заголовка
   */
  setSelected(id: string): void {
    if (this.current.value !== id) {
      this.current.value = id
      this.emits?.('update:selected', id)
    }
  }

  /**
   * Handles a click on an item. The browser itself scrolls to the anchor.
   *
   * Обрабатывает клик по пункту. Прокрутку к якорю выполняет сам браузер.
   * @param event native event / нативное событие
   * @param item clicked item / нажатый пункт
   */
  onClick(event: MouseEvent, item: TableOfContentsItem): void {
    // With the controlled value the heading can already be current here but not in the parent
    if (
      this.current.value === item.id
      && this.getSelected() !== item.id
    ) {
      this.emits?.('update:selected', item.id)
    } else {
      this.setSelected(item.id)
    }

    this.emits?.('click', event, item)
  }
}
