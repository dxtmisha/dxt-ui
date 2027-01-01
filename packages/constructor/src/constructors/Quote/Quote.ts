import { isDangerousProtocol } from '@dxtmisha/media'
import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'

import { ImageInclude } from '../Image'
import { SkeletonInclude } from '../Skeleton'

import type { QuoteProps } from './props'
import type { QuoteComponents, QuoteEmits, QuoteSlots } from './types'

/** Quote dependency constructors type / Тип конструкторов зависимостей Quote */
export type QuoteConstructors = {
  /** Author photo constructor / Конструктор фото автора */
  image: typeof ImageInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Quote orchestrator: a quotation with its author.
 *
 * Оркестратор Quote: цитата с автором.
 */
export class Quote extends DesignLogicAbstract<
  HTMLDivElement,
  QuoteComponents,
  QuoteEmits,
  QuoteSlots,
  QuoteProps,
  QuoteConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<QuoteConstructors> = {
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        () => (this.props.isSkeleton ? { isSkeleton: true } : {})
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText'])
  }

  /**
   * Address of the quoted material. Dangerous protocols are rejected.
   *
   * Адрес цитируемого материала. Опасные протоколы отклоняются.
   * @returns address or undefined / адрес или undefined
   */
  getCite(): string | undefined {
    const cite = this.props.cite

    return isFilled(cite) && !isDangerousProtocol(cite) ? cite : undefined
  }
}
