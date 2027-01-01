import { h, type VNode } from 'vue'
import { isString } from '@dxtmisha/functional'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList } from '../../types/schemaTypes'
import type { ArticleCardProps } from './props'

/**
 * Schema.org microdata of an article card.
 *
 * Микроразметка schema.org карточки статьи.
 */
export class ArticleCardSchema {
  /**
   * @param props component properties / свойства компонента
   * @param getHref address of the article / адрес статьи
   * @param getDateTime machine-readable publication date / машиночитаемая дата публикации
   */
  constructor(
    protected readonly props: Readonly<ArticleCardProps>,
    protected readonly getHref: () => string | undefined,
    protected readonly getDateTime: () => string | undefined
  ) {
  }

  /** Attributes of the card element / Атрибуты элемента карточки */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.scope('Article') : {}
  }

  /** Attributes of the title element / Атрибуты элемента заголовка */
  get titleBinds(): SchemaList {
    return this.is() ? SchemaStaticInclude.property('headline') : {}
  }

  /**
   * Whether the microdata is shown. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return Boolean(this.props.schema && !this.props.isSkeleton)
  }

  /**
   * Renders the values in a machine-readable form.
   *
   * Отрисовывает значения в машиночитаемом виде.
   * @returns hidden block with microdata / скрытый блок с микроразметкой
   */
  render(): VNode[] {
    if (!this.is()) {
      return []
    }

    return [
      h('div', { key: 'schema', hidden: true }, [
        ...SchemaStaticInclude.renderMeta('datePublished', this.getDateTime()),
        ...SchemaStaticInclude.renderLink('url', this.getHref()),
        ...SchemaStaticInclude.renderLink('image', isString(this.props.image) ? this.props.image : undefined),
        ...this.renderAuthor()
      ])
    ]
  }

  /**
   * Renders the author of the article.
   *
   * Рендерит автора статьи.
   * @returns array of nodes / массив узлов
   */
  protected renderAuthor(): VNode[] {
    if (!this.props.author) {
      return []
    }

    return [
      h(
        'div',
        { key: 'author', ...SchemaStaticInclude.item('author', 'Person') },
        SchemaStaticInclude.renderMeta('name', this.props.author)
      )
    ]
  }
}
