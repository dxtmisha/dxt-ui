import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'

import { BulletHtml } from '../Bullet/BulletHtml'
import { SkeletonInclude } from '../Skeleton'

import type { ArticleContentProps } from './props'
import type { ArticleContentComponents, ArticleContentEmits, ArticleContentSlots } from './types'

/** ArticleContent dependency constructors type / Тип конструкторов зависимостей ArticleContent */
export type ArticleContentConstructors = {
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * ArticleContent orchestrator: readable typography for the HTML or slot content of an article.
 *
 * Оркестратор ArticleContent: читаемая типографика для HTML или содержимого слота статьи.
 */
export class ArticleContent extends DesignLogicAbstract<
  HTMLDivElement,
  ArticleContentComponents,
  ArticleContentEmits,
  ArticleContentSlots,
  ArticleContentProps,
  ArticleContentConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ArticleContentConstructors> = {
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classTextVariant'])
  }

  /**
   * HTML ready to be inserted into the page.
   *
   * HTML, готовый для вставки на страницу.
   * @returns processed HTML or undefined / обработанный HTML или undefined
   */
  getHtml(): string | undefined {
    const html = this.props.html

    if (!isFilled(html)) {
      return undefined
    }

    if (this.props.sanitizer) {
      return this.props.sanitizer(html)
    }

    if (!this.props.sanitizeHtml) {
      return html
    }

    // The sanitizer of Bullet is reused, so the rules stay in one place
    return new BulletHtml({ html, sanitizeHtml: true }, () => undefined).get()
  }
}
