/** One reaction with its counter / Одна реакция со счётчиком */
export type ChatReactionItem = {
  /** Emoji or short code of the reaction, unique in the list / Эмодзи или короткий код реакции, уникальный в списке */
  value: string
  /** Number of users who reacted; the item is hidden at zero / Количество отреагировавших; при нуле элемент скрыт */
  count?: number
  /** Whether the current user reacted / Отреагировал ли текущий пользователь */
  selected?: boolean
  /** Hint, for example the names of users / Подсказка, например имена пользователей */
  title?: string
}
