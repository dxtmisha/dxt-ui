import { isArray, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import type { FilePart, ModelMessage, TextPart } from 'ai'
import type {
  AiMessageEntry,
  AiMessageMeta,
  AiMessagesSnapshot
} from '../../types/aiTypes'

/** Monotonic counter fallback for message IDs when `crypto.randomUUID` is unavailable / Монотонный счётчик для ID сообщений, если `crypto.randomUUID` недоступен */
let messageIdSequence = 0

/**
 * Manages conversation message history (`ModelMessage[]` with serializable `AiMessageEntry` metadata)
 * for multi-turn AI chat sessions.
 * Supports defensive cloning, role helpers (`addUser`, `addAssistant`), user-turn lookup (`getLastUserIndex`),
 * rollback (`removeLast`, `truncateFrom`, `updateAt`), session serialization (`toJSON`, `fromJSON`),
 * and optional sliding-window truncation via `maxMessages` and `trimToUserStart`.
 *
 * Управляет историей сообщений диалога (`ModelMessage[]` с сериализуемыми метаданными `AiMessageEntry`)
 * для многоходовых чат-сессий AI.
 * Поддерживает защитное копирование, вспомогательные методы ролей (`addUser`, `addAssistant`),
 * поиск последнего хода пользователя (`getLastUserIndex`), откат (`removeLast`, `truncateFrom`, `updateAt`),
 * сериализацию (`toJSON`, `fromJSON`) и лимит истории `maxMessages` / `trimToUserStart`.
 */
export class AiMessages {
  /** Accumulated conversation message entries with metadata / Накопленные записи сообщений диалога с метаданными */
  protected entries: AiMessageEntry[] = []

  /** Optional maximum number of stored messages / Опциональное максимальное количество хранимых сообщений */
  protected maxMessages?: number

  /** Whether trimming drops leading non-user messages so history starts with a `'user'` turn / Удалять ли начальные сообщения не от пользователя при обрезке */
  protected trimToUserStart: boolean = false

  /**
   * Constructor initializes conversation history, optional sliding-window limit, and user-start trimming flag.
   *
   * Конструктор инициализирует историю сообщений, опциональный лимит количества сообщений и флаг обрезки до сообщения пользователя.
   * @param messages initial message list / начальный список сообщений
   * @param maxMessages optional maximum message count / опциональное максимальное количество сообщений
   * @param trimToUserStart whether trimming drops leading non-user messages (defaults to `false`) / удалять ли начальные сообщения не от пользователя при обрезке (по умолчанию `false`)
   */
  constructor(
    messages: ModelMessage[] = [],
    maxMessages?: number,
    trimToUserStart: boolean = false
  ) {
    this.trimToUserStart = trimToUserStart
    this.setMaxMessages(maxMessages)
    this.set(messages)
  }

  /**
   * Checks whether the conversation history contains no messages.
   *
   * Проверяет, пуста ли история сообщений диалога.
   * @returns true if history is empty / true, если история пуста
   */
  isEmpty(): boolean {
    return this.entries.length === 0
  }

  /**
   * Checks whether sliding-window trimming drops leading non-user messages.
   *
   * Проверяет, включено ли удаление начальных сообщений не от пользователя при обрезке истории.
   * @returns true if leading non-user messages are dropped on trim / true, если начальные не-пользовательские сообщения удаляются
   */
  isTrimToUserStart(): boolean {
    return this.trimToUserStart
  }

  /**
   * Returns a defensive copy of all stored conversation messages.
   *
   * Возвращает защитную копию всех сохранённых сообщений диалога.
   * @returns cloned message array / копия массива сообщений
   */
  get(): ModelMessage[] {
    if (this.entries.length === 0) {
      return []
    }

    return this.entries.map(entry => this.cloneMessage(entry.message))
  }

  /**
   * Returns defensive copies of all stored message entries including `id`, `createdAt`, `usage`, and `model`.
   *
   * Возвращает защитные копии всех записей сообщений с метаданными (`id`, `createdAt`, `usage`, `model`).
   * @returns cloned message entry array / копия массива записей сообщений
   */
  getEntries(): AiMessageEntry[] {
    if (this.entries.length === 0) {
      return []
    }

    return this.entries.map(entry => this.cloneEntry(entry))
  }

  /**
   * Returns a defensive copy of the message entry at the specified index, if it exists.
   *
   * Возвращает защитную копию записи сообщения по указанному индексу, если она существует.
   * @param index zero-based message index / индекс сообщения (с 0)
   * @returns cloned entry or undefined / копия записи или undefined
   */
  getEntry(index: number): AiMessageEntry | undefined {
    const entry = this.entries[index]
    return entry ? this.cloneEntry(entry) : undefined
  }

  /**
   * Returns a defensive copy of the most recent message, if any.
   *
   * Возвращает защитную копию последнего сообщения, если оно существует.
   * @returns last message or undefined / последнее сообщение или undefined
   */
  getLast(): ModelMessage | undefined {
    const last = this.entries[this.entries.length - 1]
    return last ? this.cloneMessage(last.message) : undefined
  }

  /**
   * Returns the index of the most recent `'user'` message in history, or `-1` when none exists.
   *
   * Возвращает индекс последнего сообщения с ролью `'user'` в истории или `-1`, если его нет.
   * @returns last user message index or -1 / индекс последнего сообщения пользователя или -1
   */
  getLastUserIndex(): number {
    for (let index = this.entries.length - 1; index >= 0; index--) {
      if (this.entries[index]?.message.role === 'user') {
        return index
      }
    }

    return -1
  }

  /**
   * Returns the current number of stored messages.
   *
   * Возвращает текущее количество сохранённых сообщений.
   * @returns message count / количество сообщений
   */
  getLength(): number {
    return this.entries.length
  }

  /**
   * Returns the configured sliding-window message limit, if set.
   *
   * Возвращает настроенный лимит количества сообщений в истории, если он задан.
   * @returns maximum message count or undefined / максимальное количество сообщений или undefined
   */
  getMaxMessages(): number | undefined {
    return this.maxMessages
  }

  /**
   * Replaces the entire conversation history with cloned copies of the provided messages.
   *
   * Заменяет всю историю диалога копиями переданных сообщений.
   * @param messages replacement message list / новый список сообщений
   * @returns current instance / текущий экземпляр
   */
  set(messages: ModelMessage[] = []): this {
    this.entries = messages.map(message => this.createEntry(message))
    this.trim()
    return this
  }

  /**
   * Replaces the entire conversation history with cloned copies of full `AiMessageEntry` records.
   *
   * Заменяет всю историю диалога копиями полных записей `AiMessageEntry`.
   * @param entries replacement entry list / новый список записей сообщений
   * @returns current instance / текущий экземпляр
   */
  setEntries(entries: AiMessageEntry[] = []): this {
    this.entries = entries.map(entry => this.cloneEntry(entry))
    this.trim()
    return this
  }

  /**
   * Sets the maximum number of messages retained in history (only positive finite integers are stored).
   * Immediately trims existing history when the new limit is smaller than the current length.
   *
   * Устанавливает максимальное количество сообщений в истории (сохраняются только положительные целые числа).
   * Немедленно обрезает текущую историю, если новый лимит меньше её длины.
   * @param maxMessages maximum message count or undefined to disable limit / максимальное количество сообщений или undefined для снятия ограничения
   * @returns current instance / текущий экземпляр
   */
  setMaxMessages(maxMessages?: number): this {
    this.maxMessages = typeof maxMessages === 'number'
      && Number.isFinite(maxMessages)
      && maxMessages >= 1
      ? Math.floor(maxMessages)
      : undefined
    this.trim()
    return this
  }

  /**
   * Enables or disables dropping leading non-user messages when trimming history.
   *
   * Включает или отключает удаление начальных сообщений не от пользователя при обрезке истории.
   * @param trimToUserStart whether history should start with a `'user'` message after trimming / должна ли история начинаться с `'user'` после обрезки
   * @returns current instance / текущий экземпляр
   */
  setTrimToUserStart(trimToUserStart: boolean): this {
    this.trimToUserStart = trimToUserStart
    this.trim()
    return this
  }

  /**
   * Appends a message to the conversation history and applies the sliding-window limit.
   *
   * Добавляет сообщение в историю диалога и применяет ограничение размера истории.
   * @param message model message to append / сообщение модели для добавления
   * @param meta optional message metadata / опциональные метаданные сообщения
   * @returns current instance / текущий экземпляр
   */
  add(message: ModelMessage, meta?: AiMessageMeta): this {
    this.entries.push(this.createEntry(message, meta))
    this.trim()
    return this
  }

  /**
   * Appends an assistant text message to the conversation history.
   *
   * Добавляет текстовое сообщение ассистента в историю диалога.
   * @param content assistant response text / текст ответа ассистента
   * @param meta optional message metadata / опциональные метаданные сообщения
   * @returns current instance / текущий экземпляр
   */
  addAssistant(content: string, meta?: AiMessageMeta): this {
    return this.add(
      {
        role: 'assistant',
        content
      },
      meta
    )
  }

  /**
   * Appends multiple messages to the conversation history.
   *
   * Добавляет несколько сообщений в историю диалога.
   * @param messages array of messages to append / массив сообщений для добавления
   * @param meta optional metadata applied to the last appended message / опциональные метаданные для последнего добавленного сообщения
   * @returns current instance / текущий экземпляр
   */
  addList(messages: ModelMessage[], meta?: AiMessageMeta): this {
    const lastIndex = messages.length - 1

    for (let index = 0; index < messages.length; index++) {
      const message = messages[index]

      if (message) {
        this.entries.push(this.createEntry(message, index === lastIndex ? meta : undefined))
      }
    }

    this.trim()
    return this
  }

  /**
   * Appends a user message (plain string or content parts array) to the conversation history.
   *
   * Добавляет сообщение пользователя (строку или массив частей содержимого) в историю диалога.
   * @param content user message text or content parts / текст сообщения пользователя или массив частей содержимого
   * @param meta optional message metadata / опциональные метаданные сообщения
   * @returns current instance / текущий экземпляр
   */
  addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this {
    return this.add(
      {
        role: 'user',
        content
      },
      meta
    )
  }

  /**
   * Removes and returns the most recent message from the conversation history, if any.
   *
   * Удаляет и возвращает последнее сообщение из истории диалога, если оно существует.
   * @returns removed message or undefined / удалённое сообщение или undefined
   */
  removeLast(): ModelMessage | undefined {
    const removed = this.entries.pop()
    return removed ? this.cloneMessage(removed.message) : undefined
  }

  /**
   * Replaces the message at the specified index while preserving its original `id` unless overridden in `meta`.
   *
   * Заменяет сообщение по указанному индексу, сохраняя исходный `id`, если он не переопределён в `meta`.
   * @param index zero-based target index / целевой индекс (с 0)
   * @param message replacement message / новое сообщение
   * @param meta optional metadata overrides / опциональные метаданные
   * @returns true if message was updated / true, если сообщение обновлено
   */
  updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean {
    const existing = this.entries[index]

    if (!existing) {
      return false
    }

    this.entries[index] = this.createEntry(message, {
      id: meta?.id ?? existing.id,
      createdAt: meta?.createdAt ?? existing.createdAt,
      ...(meta?.usage !== undefined ? { usage: meta.usage } : {}),
      ...(meta?.model !== undefined ? { model: meta.model } : {})
    })
    return true
  }

  /**
   * Clears all stored conversation messages.
   *
   * Очищает все сохранённые сообщения диалога.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.entries = []
    return this
  }

  /**
   * Restores conversation history, `maxMessages`, and `trimToUserStart` from a serialized `AiMessagesSnapshot`.
   *
   * Восстанавливает историю сообщений, `maxMessages` и `trimToUserStart` из сериализованного снимка `AiMessagesSnapshot`.
   * @param snapshot serialized messages snapshot / сериализованный снимок истории сообщений
   * @returns current instance / текущий экземпляр
   */
  fromJSON(snapshot: AiMessagesSnapshot): this {
    this.trimToUserStart = snapshot.trimToUserStart === true
    this.setMaxMessages(snapshot.maxMessages)

    const entries = isArray(snapshot.messages) ? snapshot.messages : []
    this.entries = entries.map(entry => this.cloneEntry(entry))
    this.trim()
    return this
  }

  /**
   * Exports conversation history and settings as a JSON-serializable `AiMessagesSnapshot`.
   *
   * Экспортирует историю сообщений и настройки в JSON-сериализуемый снимок `AiMessagesSnapshot`.
   * @returns serializable messages snapshot / сериализуемый снимок истории сообщений
   */
  toJSON(): AiMessagesSnapshot {
    return {
      messages: this.getEntries(),
      ...(this.maxMessages !== undefined ? { maxMessages: this.maxMessages } : {}),
      ...(this.trimToUserStart ? { trimToUserStart: true } : {})
    }
  }

  /**
   * Removes all messages starting from the specified zero-based index (inclusive).
   *
   * Удаляет все сообщения начиная с указанного индекса (включительно).
   * @param index zero-based cutoff index / индекс отсечения (с 0)
   * @returns current instance / текущий экземпляр
   */
  truncateFrom(index: number): this {
    if (index <= 0) {
      this.entries = []
      return this
    }

    if (index < this.entries.length) {
      this.entries = this.entries.slice(0, index)
    }

    return this
  }

  /**
   * Creates a defensive clone of an `AiMessageEntry`.
   *
   * Создаёт защитную копию записи `AiMessageEntry`.
   * @param entry source message entry / исходная запись сообщения
   * @returns cloned message entry / копия записи сообщения
   */
  protected cloneEntry(entry: AiMessageEntry): AiMessageEntry {
    return {
      id: isString(entry.id) && entry.id.length > 0 ? entry.id : this.generateId(),
      createdAt: typeof entry.createdAt === 'number' && Number.isFinite(entry.createdAt)
        ? entry.createdAt
        : Date.now(),
      message: this.cloneMessage(entry.message),
      ...(entry.usage ? { usage: { ...entry.usage } } : {}),
      ...(entry.model !== undefined ? { model: entry.model } : {})
    }
  }

  /**
   * Creates a defensive shallow clone of a `ModelMessage`, including cloning its `content` parts array when applicable.
   *
   * Создаёт защитную копию `ModelMessage`, включая копирование массива частей `content`, если он является массивом.
   * @param message source message / исходное сообщение
   * @returns cloned message / копия сообщения
   */
  protected cloneMessage(message: ModelMessage): ModelMessage {
    if (isArray(message.content)) {
      const clonedContent = message.content.map(part => (
        isObjectNotArray(part) ? { ...part } : part
      ))

      return {
        ...message,
        content: clonedContent
      } as ModelMessage
    }

    return { ...message }
  }

  /**
   * Creates a new `AiMessageEntry` wrapping a cloned `ModelMessage` with generated or provided metadata.
   *
   * Создаёт новую запись `AiMessageEntry` с копией `ModelMessage` и сгенерированными или переданными метаданными.
   * @param message source model message / исходное сообщение модели
   * @param meta optional metadata overrides / опциональные метаданные
   * @returns new message entry / новая запись сообщения
   */
  protected createEntry(message: ModelMessage, meta?: AiMessageMeta): AiMessageEntry {
    return {
      id: meta?.id && meta.id.length > 0 ? meta.id : this.generateId(),
      createdAt: typeof meta?.createdAt === 'number' && Number.isFinite(meta.createdAt)
        ? meta.createdAt
        : Date.now(),
      message: this.cloneMessage(message),
      ...(meta?.usage ? { usage: { ...meta.usage } } : {}),
      ...(meta?.model !== undefined ? { model: meta.model } : {})
    }
  }

  /**
   * Generates a unique message identifier using `crypto.randomUUID()` when available or a monotonic fallback.
   *
   * Генерирует уникальный идентификатор сообщения через `crypto.randomUUID()` или монотонный запасной вариант.
   * @returns unique message identifier / уникальный идентификатор сообщения
   */
  protected generateId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }

    messageIdSequence += 1
    return `msg_${Date.now()}_${messageIdSequence}`
  }

  /**
   * Truncates stored entries to the last `maxMessages` entries when a limit is configured,
   * drops any leading orphan `'tool'` messages, and optionally drops leading non-`'user'` messages
   * when `trimToUserStart` is enabled.
   *
   * Обрезает сохранённые записи до последних `maxMessages` при наличии лимита,
   * удаляет сиротские начальные сообщения `'tool'` и при включённом `trimToUserStart`
   * удаляет начальные сообщения не от пользователя.
   */
  protected trim(): void {
    if (this.maxMessages !== undefined && this.entries.length > this.maxMessages) {
      this.entries = this.entries.slice(this.entries.length - this.maxMessages)

      while (this.entries[0]?.message.role === 'tool') {
        this.entries.shift()
      }
    }

    if (this.trimToUserStart) {
      while (this.entries.length > 0 && this.entries[0]?.message.role !== 'user') {
        this.entries.shift()
      }
    }
  }
}
