import type { VNode } from 'vue'
import { type DesignComponents, getBind } from '@dxtmisha/functional'

import type { CardMediaProps } from './props'
import type { CardMediaComponents } from './types'

/**
 * Renders the list of badges of CardMedia.
 *
 * Рендерит список бейджей CardMedia.
 */
export class CardMediaBadges {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param components design components registry / реестр дизайн-компонентов
   */
  constructor(
    protected readonly props: Readonly<CardMediaProps>,
    protected readonly components?: DesignComponents<CardMediaComponents, CardMediaProps>
  ) {
  }

  /**
   * Renders badges in the normal flow, so several badges do not overlap each other.
   *
   * Рендерит бейджи в обычном потоке, чтобы они не накладывались друг на друга.
   * @returns array of nodes / массив узлов
   */
  render(): VNode[] {
    return (this.props.badges ?? []).flatMap((badge, index) => this.components?.render(
      'badge',
      getBind(badge, { key: `badge-${index}`, overlap: 'static' }, 'label'),
      undefined,
      'badge'
    ) ?? [])
  }
}
