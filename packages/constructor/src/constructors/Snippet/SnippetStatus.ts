import { h, type VNode } from 'vue'
import type { DesignName } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import type { TextInclude } from '../../classes/TextInclude'
import type { SnippetEvent } from './SnippetEvent'

/**
 * Renders the live region that announces the copying result to screen readers.
 *
 * Рендерит живую область, объявляющую скринридерам о результате копирования.
 */
export class SnippetStatus {
  /**
   * Constructor for initializing SnippetStatus.
   *
   * Конструктор для инициализации SnippetStatus.
   * @param naming component naming helper / помощник именования компонента
   * @param event function returning event handler / функция, возвращающая обработчик событий
   * @param text function returning text include / функция, возвращающая менеджер текстов
   */
  constructor(
    protected readonly naming: DesignName,
    protected readonly event: () => SnippetEvent,
    protected readonly text: () => TextInclude
  ) {
  }

  /**
   * Renders the live region. It is always present so that changes of its text are announced.
   * The text node is replaced on every copy so that a repeated copy is announced again.
   *
   * Рендерит живую область. Она присутствует всегда, чтобы изменения её текста объявлялись.
   * Текстовый узел заменяется при каждом копировании, чтобы повторное копирование объявлялось снова.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  render(): VNode[] {
    return [
      h(
        'span',
        {
          key: 'status',
          class: this.naming.getSubClass('status'),
          ...AriaStaticInclude.role('status'),
          ...AriaStaticInclude.live('polite'),
          ...AriaStaticInclude.atomic(true)
        },
        this.event().isCopied()
          ? [h('span', { key: this.event().getCount() }, this.text().copiedClipboard)]
          : []
      )
    ]
  }
}
