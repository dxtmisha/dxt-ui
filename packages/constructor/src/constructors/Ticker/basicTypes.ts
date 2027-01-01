/** News item of the ticker / Новость бегущей строки */
export type TickerItem = {
  /** Text of the news / Текст новости */
  label: string
  /** Address of the news / Адрес новости */
  href?: string
  /** Unique key / Уникальный ключ */
  id?: string | number
}

/** Component map for including the Ticker component / Карта компонентов для подключения компонента Ticker */
export type TickerComponentInclude = {
  /** Ticker component configuration / Конфигурация компонента Ticker */
  ticker?: object
}
