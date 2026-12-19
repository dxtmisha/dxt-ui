import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiMessages - Менеджер истории диалога`}),`
`,c.jsx(n.h1,{id:`класс-aimessages`,children:`Класс AiMessages`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiMessages`}),` управляет историей многоходового диалога (`,c.jsx(n.code,{children:`ModelMessage[]`}),` в паре с сериализуемыми метаданными `,c.jsx(n.code,{children:`AiMessageEntry`}),`) для чат-сессий `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Поддерживает защитное клонирование, вспомогательные методы ролей, поиск последнего хода пользователя, откат и ветвление диалога, JSON-сериализацию, а также ограничение истории через `,c.jsx(n.code,{children:`maxMessages`}),` и `,c.jsx(n.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защитное клонирование`}),` — клонирует входящие и исходящие объекты `,c.jsx(n.code,{children:`ModelMessage`}),` и массивы частей содержимого, исключая внешние мутации истории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Учёт метаданных`}),` — хранит `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`usage`}),` и `,c.jsx(n.code,{children:`model`}),` для каждой записи через `,c.jsx(n.code,{children:`AiMessageEntry`}),` и `,c.jsx(n.code,{children:`AiMessageMeta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Скользящее окно истории`}),` — применяет лимит `,c.jsx(n.code,{children:`maxMessages`}),` (положительные целые числа), удаляет сиротские начальные сообщения `,c.jsx(n.code,{children:`'tool'`}),` и опционально отбрасывает начальные сообщения не от `,c.jsx(n.code,{children:`'user'`}),` при включённом `,c.jsx(n.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Откат и сериализация`}),` — предоставляет `,c.jsx(n.code,{children:`removeLast()`}),`, `,c.jsx(n.code,{children:`updateAt()`}),`, `,c.jsx(n.code,{children:`truncateFrom()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),` и `,c.jsx(n.code,{children:`fromJSON()`}),` для сохранения и восстановления сессий.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiMessages(
  messages?: ModelMessage[],
  maxMessages?: number,
  trimToUserStart?: boolean
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: ModelMessage[] = []`}),` — начальный список сообщений диалога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — опциональный лимит количества сообщений (только положительные целые числа).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart: boolean = false`}),` — удалять ли начальные сообщения не от `,c.jsx(n.code,{children:`'user'`}),` при обрезке.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEmpty(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если история диалога пуста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTrimToUserStart(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если при обрезке удаляются начальные сообщения не от `,c.jsx(n.code,{children:`'user'`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`чтение-истории`,children:`Чтение истории`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ModelMessage[]`}),` — Возвращает защитную копию всех сохранённых сообщений `,c.jsx(n.code,{children:`ModelMessage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEntries(): AiMessageEntry[]`}),` — Возвращает защитные копии всех записей `,c.jsx(n.code,{children:`AiMessageEntry`}),` с метаданными.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEntry(index: number): AiMessageEntry | undefined`}),` — Возвращает копию записи по индексу `,c.jsx(n.code,{children:`index`}),` или `,c.jsx(n.code,{children:`undefined`}),`, если индекс вне диапазона.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLast(): ModelMessage | undefined`}),` — Возвращает копию последнего сообщения или `,c.jsx(n.code,{children:`undefined`}),`, если история пуста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastUserIndex(): number`}),` — Возвращает индекс последнего сообщения с ролью `,c.jsx(n.code,{children:`'user'`}),` или `,c.jsx(n.code,{children:`-1`}),`, если его нет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLength(): number`}),` — Возвращает текущее количество сохранённых сообщений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxMessages(): number | undefined`}),` — Возвращает настроенный лимит `,c.jsx(n.code,{children:`maxMessages`}),`, если он задан.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обновление-и-добавление`,children:`Обновление и добавление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(messages?: ModelMessage[]): this`}),` — Заменяет всю историю копиями `,c.jsx(n.code,{children:`messages`}),` (по умолчанию `,c.jsx(n.code,{children:`[]`}),`) и выполняет обрезку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEntries(entries?: AiMessageEntry[]): this`}),` — Заменяет всю историю копиями записей `,c.jsx(n.code,{children:`AiMessageEntry`}),` (по умолчанию `,c.jsx(n.code,{children:`[]`}),`) и выполняет обрезку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMaxMessages(maxMessages?: number): this`}),` — Устанавливает или снимает лимит `,c.jsx(n.code,{children:`maxMessages`}),` и немедленно обрезает историю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTrimToUserStart(trimToUserStart: boolean): this`}),` — Включает или отключает удаление начальных не-пользовательских сообщений и обрезает историю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(message: ModelMessage, meta?: AiMessageMeta): this`}),` — Добавляет сообщение с опциональными метаданными и применяет обрезку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addAssistant(content: string, meta?: AiMessageMeta): this`}),` — Добавляет текстовое сообщение ассистента (`,c.jsx(n.code,{children:`'assistant'`}),`) с опциональными метаданными.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(messages: ModelMessage[], meta?: AiMessageMeta): this`}),` — Добавляет список сообщений (применяя `,c.jsx(n.code,{children:`meta`}),` к последнему сообщению) и обрезает историю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this`}),` — Добавляет текстовое или мультимодальное сообщение пользователя (`,c.jsx(n.code,{children:`'user'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`откат-и-сериализация`,children:`Откат и сериализация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLast(): ModelMessage | undefined`}),` — Удаляет и возвращает копию последнего сообщения или `,c.jsx(n.code,{children:`undefined`}),`, если история пуста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean`}),` — Заменяет сообщение по индексу `,c.jsx(n.code,{children:`index`}),`, сохраняя `,c.jsx(n.code,{children:`id`}),` и `,c.jsx(n.code,{children:`createdAt`}),`, если они не переопределены в `,c.jsx(n.code,{children:`meta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает все сохранённые сообщения диалога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`truncateFrom(index: number): this`}),` — Удаляет все сообщения начиная с индекса `,c.jsx(n.code,{children:`index`}),` (включительно).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): AiMessagesSnapshot`}),` — Экспортирует записи истории и параметры обрезки в JSON-сериализуемый снимок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fromJSON(snapshot: AiMessagesSnapshot): this`}),` — Восстанавливает записи истории и параметры обрезки из сериализованного снимка `,c.jsx(n.code,{children:`AiMessagesSnapshot`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiMessages } from '@dxtmisha/ai'

const history = new AiMessages([], 10, true)

history
  .addUser('Кратко опиши строгий режим TypeScript.')
  .addAssistant('Строгий режим включает усиленные проверки типов.', { model: 'gpt-4.1' })

const snapshot = history.toJSON()
const restored = new AiMessages().fromJSON(snapshot)

console.log(restored.getLength()) // 2
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aimessagemeta`,children:`AiMessageMeta`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Опциональный уникальный идентификатор сообщения (генерируется автоматически, если не указан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: number`}),` — Опциональная метка времени создания в миллисекундах (по умолчанию `,c.jsx(n.code,{children:`Date.now()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Опциональный расход токенов для данного сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Опциональный идентификатор модели, создавшей сообщение.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aimessageentry`,children:`AiMessageEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Уникальный идентификатор сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: number`}),` — Метка времени создания в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: ModelMessage`}),` — Сообщение модели Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Опциональный расход токенов для данного сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Опциональный идентификатор модели, создавшей сообщение.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aimessagessnapshot`,children:`AiMessagesSnapshot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: AiMessageEntry[]`}),` — Сохранённые записи сообщений с метаданными.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — Опциональный лимит количества сообщений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — Удалять ли начальные сообщения не от пользователя при обрезке.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};