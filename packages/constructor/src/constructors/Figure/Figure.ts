import { isDangerousProtocol } from '@dxtmisha/media'
import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'

import { TextInclude } from '../../classes/TextInclude'
import { ImageInclude } from '../Image'
import { SkeletonInclude } from '../Skeleton'

import type { FigureProps } from './props'
import type { FigureComponents, FigureEmits, FigureSlots } from './types'

/** Figure dependency constructors type / Тип конструкторов зависимостей Figure */
export type FigureConstructors = {
  /** Image constructor / Конструктор изображения */
  image: typeof ImageInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * Figure orchestrator: media with a caption and a source.
 *
 * Оркестратор Figure: медиа с подписью и источником.
 */
export class Figure extends DesignLogicAbstract<
  HTMLDivElement,
  FigureComponents,
  FigureEmits,
  FigureSlots,
  FigureProps,
  FigureConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FigureConstructors> = {
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        () => ({
          // The picture is content: it needs a text alternative
          tagImg: true,
          alt: this.props.caption ?? '',
          ...(this.props.isSkeleton ? { isSkeleton: true } : {})
        })
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText', 'classBackground']),
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Address of the source. Dangerous protocols are rejected.
   *
   * Адрес источника. Опасные протоколы отклоняются.
   * @returns address or undefined / адрес или undefined
   */
  getSourceHref(): string | undefined {
    const href = this.props.sourceHref

    return isFilled(href) && !isDangerousProtocol(href) ? href : undefined
  }
}
