import type { VNode } from 'vue'
import { type DesignComponents, getBind, isObjectNotArray } from '@dxtmisha/functional'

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
    const repeats = new Map<string, number>()

    return (this.props.badges ?? []).flatMap(badge => this.components?.render(
      'badge',
      getBind(badge, { key: this.getKey(badge, repeats), overlap: 'static' }, 'label'),
      undefined,
      'badge'
    ) ?? [])
  }

  /**
   * Key from the text of the badge, equal texts are numbered.
   *
   * Ключ из текста бейджа, одинаковые тексты нумеруются.
   * @param badge badge text or properties / текст или свойства бейджа
   * @param repeats number of badges with the same text / количество бейджей с тем же текстом
   * @returns key / ключ
   */
  protected getKey(badge: unknown, repeats: Map<string, number>): string {
    const text = String(isObjectNotArray(badge) && 'label' in badge ? badge.label : badge)
    const repeat = repeats.get(text) ?? 0

    repeats.set(text, repeat + 1)

    return `badge-${text}-${repeat}`
  }
}
