import { h, type VNode } from 'vue'
import { isFilled, isObjectNotArray, isString } from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList, SchemaType } from '../../types/schemaTypes'
import type { ProductCardProps } from './props'

/**
 * Schema.org microdata of a product card: Product, Offer and AggregateRating.
 *
 * Микроразметка schema.org карточки товара: Product, Offer и AggregateRating.
 */
export class ProductCardSchema {
  /**
   * @param props component properties / свойства компонента
   * @param getHref address of the product page / адрес страницы товара
   */
  constructor(
    protected readonly props: Readonly<ProductCardProps>,
    protected readonly getHref: () => string | undefined
  ) {
  }

  /** Attributes of the card element / Атрибуты элемента карточки */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.scope('Product') : {}
  }

  /** Attributes of the title element / Атрибуты элемента названия */
  get titleBinds(): SchemaList {
    return this.is() ? SchemaStaticInclude.property('name') : {}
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
   * Renders the values that the visible markup does not hold in a machine-readable form.
   *
   * Отрисовывает значения, которых нет в видимой разметке в машиночитаемом виде.
   * @returns hidden block with microdata / скрытый блок с микроразметкой
   */
  render(): VNode[] {
    if (!this.is()) {
      return []
    }

    return [
      h('div', { key: 'schema', hidden: true }, [
        ...this.renderTag('meta', SchemaStaticInclude.meta('description', this.getDescription())),
        ...this.renderTag('link', SchemaStaticInclude.link('image', this.getImage())),
        ...this.renderTag('link', SchemaStaticInclude.link('url', this.getHref())),
        ...this.renderBrand(),
        ...this.renderOffer(),
        ...this.renderRating()
      ])
    ]
  }

  /**
   * Description as a plain string.
   *
   * Описание обычной строкой.
   * @returns description or undefined / описание или undefined
   */
  protected getDescription(): string | undefined {
    const description: unknown = this.props.description

    return isString(description) ? description : undefined
  }

  /**
   * Address of the product image.
   *
   * Адрес изображения товара.
   * @returns address or undefined / адрес или undefined
   */
  protected getImage(): string | undefined {
    // A card with a carousel only takes the picture of the first slide
    const list: unknown = this.props.carouselAttrs?.list
    const slide: unknown = Array.isArray(list) ? list[0] : undefined
    const image: unknown = this.props.image
      ?? (isObjectNotArray(slide) && 'image' in slide ? slide.image : undefined)
    const value = isObjectNotArray(image) && 'value' in image ? image.value : image

    return isString(value) ? value : undefined
  }

  /**
   * Renders the brand of the product.
   *
   * Рендерит бренд товара.
   * @returns array of nodes / массив узлов
   */
  protected renderBrand(): VNode[] {
    if (this.props.brandHide || !isFilled(this.props.brand)) {
      return []
    }

    return this.renderItem('brand', 'Brand', [
      ...this.renderTag('meta', SchemaStaticInclude.meta('name', this.props.brand))
    ])
  }

  /**
   * Renders a nested item of the microdata.
   *
   * Рендерит вложенный объект микроразметки.
   * @param name name of the property / название свойства
   * @param type type of the item / тип объекта
   * @param children values of the item / значения объекта
   * @returns array of nodes / массив узлов
   */
  protected renderItem(
    name: string,
    type: SchemaType,
    children: VNode[]
  ): VNode[] {
    return [
      h('div', { key: name, ...SchemaStaticInclude.property(name), ...SchemaStaticInclude.scope(type) }, children)
    ]
  }

  /**
   * Renders the offer: price, currency and availability.
   *
   * Рендерит предложение: цену, валюту и наличие.
   * @returns array of nodes / массив узлов
   */
  protected renderOffer(): VNode[] {
    const price = toNumberOrUndefined(this.props.price ?? this.props.priceAttrs?.value)
    const currency = this.props.currency ?? this.props.priceAttrs?.currency

    // An offer is not valid without a price and its currency
    if (
      price === undefined
      || !isFilled(currency)
    ) {
      return []
    }

    return this.renderItem('offers', 'Offer', [
      ...this.renderTag('meta', SchemaStaticInclude.meta('price', price)),
      ...this.renderTag('meta', SchemaStaticInclude.meta('priceCurrency', currency)),
      ...this.renderTag('link', SchemaStaticInclude.link(
        'availability',
        SchemaStaticInclude.url(this.props.unavailable ? 'OutOfStock' : 'InStock')
      ))
    ])
  }

  /**
   * Renders the aggregate rating.
   *
   * Рендерит сводный рейтинг.
   * @returns array of nodes / массив узлов
   */
  protected renderRating(): VNode[] {
    const value = toNumberOrUndefined(this.props.rating ?? this.props.ratingAttrs?.value)
    const count = toNumberOrUndefined(this.props.ratingCount ?? this.props.ratingAttrs?.count)
    const max = this.props.ratingAttrs?.max ?? 5

    // A rating is not valid without the number of reviews
    if (
      this.props.ratingHide
      || value === undefined
      || !count
    ) {
      return []
    }

    return this.renderItem('aggregateRating', 'AggregateRating', [
      ...this.renderTag('meta', SchemaStaticInclude.meta('ratingValue', Math.min(max, Math.max(0, value)))),
      ...this.renderTag('meta', SchemaStaticInclude.meta('ratingCount', count)),
      ...this.renderTag('meta', SchemaStaticInclude.meta('bestRating', max))
    ])
  }

  /**
   * Renders a tag when it has a value.
   *
   * Рендерит тег, если у него есть значение.
   * @param tag tag name / имя тега
   * @param attrs microdata attributes / атрибуты микроразметки
   * @returns array of nodes / массив узлов
   */
  protected renderTag(tag: 'link' | 'meta', attrs: SchemaList): VNode[] {
    return attrs.itemprop ? [h(tag, { key: attrs.itemprop, ...attrs })] : []
  }
}
