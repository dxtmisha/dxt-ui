/** Schema.org types used in microdata / Типы schema.org, используемые в микроразметке */
export type SchemaType = 'AggregateRating'
  | 'Answer'
  | 'Article'
  | 'Brand'
  | 'BreadcrumbList'
  | 'FAQPage'
  | 'ListItem'
  | 'Offer'
  | 'Person'
  | 'Product'
  | 'PropertyValue'
  | 'Question'
  | 'Rating'

/** Schema.org microdata attributes/ Атрибуты микроразметки schema.org */
export type SchemaList = {
  /** Starts a new item / Начинает новый объект */
  itemscope?: ''
  /** Address of the item type / Адрес типа объекта */
  itemtype?: string
  /** Name of the property / Название свойства */
  itemprop?: string
  /** Machine-readable value of a meta tag / Машиночитаемое значение мета-тега */
  content?: string
  /** Value of a link tag / Значение тега link */
  href?: string
}

/** Interface for including schema.org microdata/ Интерфейс для включения микроразметки schema.org */
export type SchemaPropsInclude = {
  /** Adds schema.org microdata / Добавляет микроразметку schema.org */
  schema?: boolean
}
