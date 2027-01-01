import type { ConstrEmit } from '@dxtmisha/functional'

import { SnippetEvent } from '../Snippet/SnippetEvent'

import type { ShareProps } from './props'
import type { ShareEmits } from './types'

/**
 * Copies the shared address and keeps the copied state.
 *
 * Копирует отправляемый адрес и хранит состояние копирования.
 */
export class ShareCopy extends SnippetEvent {
  /**
   * @param props component properties / свойства компонента
   * @param getUrl shared address / отправляемый адрес
   * @param emits component events / события компонента
   */
  constructor(
    props: Readonly<ShareProps>,
    protected readonly getUrl: () => string | undefined,
    emits?: ConstrEmit<ShareEmits>
  ) {
    super(props, emits)
  }

  /**
   * Returns the address to be copied.
   *
   * Возвращает копируемый адрес.
   * @returns address or undefined / адрес или undefined
   */
  protected override getValue(): string | undefined {
    return this.getUrl()
  }
}
