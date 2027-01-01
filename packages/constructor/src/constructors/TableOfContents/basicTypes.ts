/** Item of the table of contents / Пункт оглавления */
export type TableOfContentsItem = {
  /** Identifier of the heading element / Идентификатор элемента заголовка */
  id: string
  /** Text of the item / Текст пункта */
  label: string
  /** Nesting level, starting from 1 / Уровень вложенности, начиная с 1 */
  level?: number
}

/** Component map for including the TableOfContents component / Карта компонентов для подключения компонента TableOfContents */
export type TableOfContentsComponentInclude = {
  /** TableOfContents component configuration / Конфигурация компонента TableOfContents */
  tableOfContents?: object
}
