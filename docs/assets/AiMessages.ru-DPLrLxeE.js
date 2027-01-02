import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiMessages - Менеджер истории диалога`}),`
`,c.jsx(t.h1,{id:`класс-aimessages`,children:`Класс AiMessages`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiMessages`}),` управляет историей многоходового диалога (`,c.jsx(t.code,{children:`ModelMessage[]`}),` в паре с сериализуемыми метаданными `,c.jsx(t.code,{children:`AiMessageEntry`}),`) для чат-сессий `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Поддерживает защитное клонирование, вспомогательные методы ролей, поиск последнего хода пользователя, откат и ветвление диалога, JSON-сериализацию, а также ограничение истории через `,c.jsx(t.code,{children:`maxMessages`}),` и `,c.jsx(t.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитное клонирование`}),` — клонирует входящие и исходящие объекты `,c.jsx(t.code,{children:`ModelMessage`}),` и массивы частей содержимого, исключая внешние мутации истории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Учёт метаданных`}),` — хранит `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`usage`}),` и `,c.jsx(t.code,{children:`model`}),` для каждой записи через `,c.jsx(t.code,{children:`AiMessageEntry`}),` и `,c.jsx(t.code,{children:`AiMessageMeta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Скользящее окно истории`}),` — применяет лимит `,c.jsx(t.code,{children:`maxMessages`}),` (положительные целые числа), удаляет сиротские начальные сообщения `,c.jsx(t.code,{children:`'tool'`}),` и опционально отбрасывает начальные сообщения не от `,c.jsx(t.code,{children:`'user'`}),` при включённом `,c.jsx(t.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Откат и сериализация`}),` — предоставляет `,c.jsx(t.code,{children:`removeLast()`}),`, `,c.jsx(t.code,{children:`updateAt()`}),`, `,c.jsx(t.code,{children:`truncateFrom()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),` и `,c.jsx(t.code,{children:`fromJSON()`}),` для сохранения и восстановления сессий.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiMessages(
  messages?: ModelMessage[],
  maxMessages?: number,
  trimToUserStart?: boolean
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: ModelMessage[] = []`}),` — начальный список сообщений диалога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — опциональный лимит количества сообщений (только положительные целые числа).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart: boolean = false`}),` — удалять ли начальные сообщения не от `,c.jsx(t.code,{children:`'user'`}),` при обрезке.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEmpty(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если история диалога пуста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTrimToUserStart(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если при обрезке удаляются начальные сообщения не от `,c.jsx(t.code,{children:`'user'`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`чтение-истории`,children:`Чтение истории`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ModelMessage[]`}),` — Возвращает защитную копию всех сохранённых сообщений `,c.jsx(t.code,{children:`ModelMessage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEntries(): AiMessageEntry[]`}),` — Возвращает защитные копии всех записей `,c.jsx(t.code,{children:`AiMessageEntry`}),` с метаданными.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEntry(index: number): AiMessageEntry | undefined`}),` — Возвращает копию записи по индексу `,c.jsx(t.code,{children:`index`}),` или `,c.jsx(t.code,{children:`undefined`}),`, если индекс вне диапазона.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLast(): ModelMessage | undefined`}),` — Возвращает копию последнего сообщения или `,c.jsx(t.code,{children:`undefined`}),`, если история пуста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastUserIndex(): number`}),` — Возвращает индекс последнего сообщения с ролью `,c.jsx(t.code,{children:`'user'`}),` или `,c.jsx(t.code,{children:`-1`}),`, если его нет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLength(): number`}),` — Возвращает текущее количество сохранённых сообщений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxMessages(): number | undefined`}),` — Возвращает настроенный лимит `,c.jsx(t.code,{children:`maxMessages`}),`, если он задан.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обновление-и-добавление`,children:`Обновление и добавление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(messages?: ModelMessage[]): this`}),` — Заменяет всю историю копиями `,c.jsx(t.code,{children:`messages`}),` (по умолчанию `,c.jsx(t.code,{children:`[]`}),`) и выполняет обрезку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEntries(entries?: AiMessageEntry[]): this`}),` — Заменяет всю историю копиями записей `,c.jsx(t.code,{children:`AiMessageEntry`}),` (по умолчанию `,c.jsx(t.code,{children:`[]`}),`) и выполняет обрезку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMaxMessages(maxMessages?: number): this`}),` — Устанавливает или снимает лимит `,c.jsx(t.code,{children:`maxMessages`}),` и немедленно обрезает историю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTrimToUserStart(trimToUserStart: boolean): this`}),` — Включает или отключает удаление начальных не-пользовательских сообщений и обрезает историю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(message: ModelMessage, meta?: AiMessageMeta): this`}),` — Добавляет сообщение с опциональными метаданными и применяет обрезку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addAssistant(content: string, meta?: AiMessageMeta): this`}),` — Добавляет текстовое сообщение ассистента (`,c.jsx(t.code,{children:`'assistant'`}),`) с опциональными метаданными.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(messages: ModelMessage[], meta?: AiMessageMeta): this`}),` — Добавляет список сообщений (применяя `,c.jsx(t.code,{children:`meta`}),` к последнему сообщению) и обрезает историю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this`}),` — Добавляет текстовое или мультимодальное сообщение пользователя (`,c.jsx(t.code,{children:`'user'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`откат-и-сериализация`,children:`Откат и сериализация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLast(): ModelMessage | undefined`}),` — Удаляет и возвращает копию последнего сообщения или `,c.jsx(t.code,{children:`undefined`}),`, если история пуста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean`}),` — Заменяет сообщение по индексу `,c.jsx(t.code,{children:`index`}),`, сохраняя `,c.jsx(t.code,{children:`id`}),` и `,c.jsx(t.code,{children:`createdAt`}),`, если они не переопределены в `,c.jsx(t.code,{children:`meta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает все сохранённые сообщения диалога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`truncateFrom(index: number): this`}),` — Удаляет все сообщения начиная с индекса `,c.jsx(t.code,{children:`index`}),` (включительно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): AiMessagesSnapshot`}),` — Экспортирует записи истории и параметры обрезки в JSON-сериализуемый снимок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fromJSON(snapshot: AiMessagesSnapshot): this`}),` — Восстанавливает записи истории и параметры обрезки из сериализованного снимка `,c.jsx(t.code,{children:`AiMessagesSnapshot`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiMessages } from '@dxtmisha/ai'

const history = new AiMessages([], 10, true)

history
  .addUser('Кратко опиши строгий режим TypeScript.')
  .addAssistant('Строгий режим включает усиленные проверки типов.', { model: 'gpt-4.1' })

const snapshot = history.toJSON()
const restored = new AiMessages().fromJSON(snapshot)

console.log(restored.getLength()) // 2
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aimessagemeta`,children:`AiMessageMeta`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Опциональный уникальный идентификатор сообщения (генерируется автоматически, если не указан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: number`}),` — Опциональная метка времени создания в миллисекундах (по умолчанию `,c.jsx(t.code,{children:`Date.now()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Опциональный расход токенов для данного сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Опциональный идентификатор модели, создавшей сообщение.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aimessageentry`,children:`AiMessageEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: number`}),` — Метка времени создания в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: ModelMessage`}),` — Сообщение модели Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Опциональный расход токенов для данного сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Опциональный идентификатор модели, создавшей сообщение.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aimessagessnapshot`,children:`AiMessagesSnapshot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: AiMessageEntry[]`}),` — Сохранённые записи сообщений с метаданными.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — Опциональный лимит количества сообщений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — Удалять ли начальные сообщения не от пользователя при обрезке.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};