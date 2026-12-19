import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiChat - Многоходовый AI чат-клиент`}),`
`,c.jsx(n.h1,{id:`класс-aichat`,children:`Класс AiChat`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiChat`}),` — это `,c.jsx(n.strong,{children:`многоходовый AI чат-клиент с управлением состоянием`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Расширяя `,c.jsx(n.code,{children:`AiBase`}),` менеджером истории диалога `,c.jsx(n.code,{children:`AiMessages`}),` и менеджером жизненного цикла `,c.jsx(n.code,{children:`AiChatLifecycle`}),` (статус, конкурентность и отмена запросов), он обеспечивает транзакционное сохранение ходов, генерацию JSON по схеме, сохранение многошаговых и клиентских `,c.jsx(n.code,{children:`tool-call`}),` вызовов в истории, редактирование прошлых сообщений с ветвлением, перегенерацию последнего ответа, четыре политики конкурентности (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, `,c.jsx(n.code,{children:`'allow'`}),`), headless-колбэки жизненного цикла, отмену активных запросов (`,c.jsx(n.code,{children:`abort()`}),`) и полную JSON-сериализацию сессии (`,c.jsx(n.code,{children:`toJSON()`}),` / `,c.jsx(n.code,{children:`fromJSON()`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Транзакционная история диалога`}),` — добавляет сообщения пользователя, инструментов и ассистента в `,c.jsx(n.code,{children:`AiMessages`}),` и очищает вложения текущего хода только после успешного завершения (или частичной отмены при `,c.jsx(n.code,{children:`commitPartialOnAbort: true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Перегенерация и редактирование ветки`}),` — методы `,c.jsx(n.code,{children:`regenerate*()`}),` и `,c.jsx(n.code,{children:`editMessage*()`}),` атомарно обновляют историю с выбранного хода, не повреждая текущий диалог при ошибке или отмене.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкий контроль конкурентности`}),` — поддерживает режимы `,c.jsx(n.code,{children:`'reject'`}),` (по умолчанию), `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` (очередь FIFO) и `,c.jsx(n.code,{children:`'allow'`}),` для перекрывающихся запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Headless-колбэки и сериализация`}),` — уведомляет `,c.jsx(n.code,{children:`AiChatCallbacks`}),` (`,c.jsx(n.code,{children:`onMessagesChange`}),`, `,c.jsx(n.code,{children:`onStatusChange`}),`, `,c.jsx(n.code,{children:`onToolCall`}),`, `,c.jsx(n.code,{children:`onToolResult`}),`, `,c.jsx(n.code,{children:`onFinish`}),`, `,c.jsx(n.code,{children:`onError`}),`) и сохраняет/восстанавливает сессию через `,c.jsx(n.code,{children:`toJSON()`}),` и `,c.jsx(n.code,{children:`fromJSON()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiChat(config?: AiChatConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiChatConfigOptions = {}`}),` — начальные опции конфигурации клиента, инструментов, истории (`,c.jsx(n.code,{children:`messages`}),`, `,c.jsx(n.code,{children:`maxMessages`}),`, `,c.jsx(n.code,{children:`trimToUserStart`}),`), `,c.jsx(n.code,{children:`concurrency`}),`, `,c.jsx(n.code,{children:`commitPartialOnAbort`}),` и `,c.jsx(n.code,{children:`callbacks`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-состояния-и-доступ-к-менеджерам`,children:`Проверки состояния и доступ к менеджерам`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCommitPartialOnAbort(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если частичный текст потока сохраняется в историю при отмене.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGenerating(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если в данный момент выполняется хотя бы один запрос чата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCallbacks(): AiChatCallbacks`}),` — Возвращает поверхностную копию зарегистрированных колбэков жизненного цикла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Возвращает активную политику конкурентности (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` или `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Возвращает унаследованный менеджер конфигурации `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Лениво создаёт и возвращает менеджер текстового контекста `,c.jsx(n.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Лениво создаёт и возвращает менеджер файловых вложений `,c.jsx(n.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Лениво создаёт и возвращает менеджер изображений `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последнего запроса или потока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLifecycle(): AiChatLifecycle`}),` — Возвращает менеджер жизненного цикла `,c.jsx(n.code,{children:`AiChatLifecycle`}),`, управляющий статусом, слотами конкурентности и активными контроллерами отмены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Лениво создаёт и возвращает диагностический логгер `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessages(): AiMessages`}),` — Лениво создаёт и возвращает менеджер истории сообщений `,c.jsx(n.code,{children:`AiMessages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Лениво создаёт и возвращает менеджер языковой модели `,c.jsx(n.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Лениво создаёт и возвращает менеджер системного prompt `,c.jsx(n.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Лениво создаёт и возвращает движок выполнения `,c.jsx(n.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): AiChatStatus`}),` — Возвращает текущий статус чата (`,c.jsx(n.code,{children:`'idle'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'streaming'`}),` или `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Лениво создаёт и возвращает менеджер инструментов `,c.jsx(n.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает суммарную статистику расхода токенов за сессию.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-жизненный-цикл-и-сериализация-сессии`,children:`Настройка, жизненный цикл и сериализация сессии`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbacks(callbacks?: AiChatCallbacks): this`}),` — Заменяет зарегистрированные колбэки жизненного цикла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommitPartialOnAbort(commitPartialOnAbort: boolean): this`}),` — Включает или отключает сохранение частичного текста при отмене потока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Изменяет политику конкурентности для одновременных запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает системный prompt, вложения ввода и всю историю сообщений диалога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetMessages(): this`}),` — Очищает только историю сообщений, сохраняя системный prompt, инструменты и конфигурацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику расхода токенов в ноль.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(reason?: unknown): this`}),` — Отменяет все активные вызовы `,c.jsx(n.code,{children:`send*()`}),`, `,c.jsx(n.code,{children:`regenerate*()`}),` и `,c.jsx(n.code,{children:`editMessage*()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): AiChatSnapshot`}),` — Экспортирует системный prompt, сообщения с метаданными, лимиты истории и расход токенов в JSON-снимок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fromJSON(snapshot: AiChatSnapshot): this`}),` — Восстанавливает историю, системный prompt и счётчики токенов из снимка (очищая старый prompt/usage, если они отсутствуют в `,c.jsx(n.code,{children:`snapshot`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`отправка-сообщений`,children:`Отправка сообщений`}),`
`,c.jsx(n.h4,{id:`send`,children:c.jsx(n.code,{children:`send`})}),`
`,c.jsxs(n.p,{children:[`Отправляет сообщение пользователя, сохраняет ход в `,c.jsx(n.code,{children:`AiMessages`}),` при успехе, очищает вложения хода и возвращает текст ответа ассистента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — текст сообщения пользователя (опционален при наличии вложений/контекста).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — текст ответа ассистента (или `,c.jsx(n.code,{children:`''`}),` при ошибке/отмене).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const answer = await chat.send('Объясни условные типы в TypeScript.')
`})}),`
`,c.jsx(n.h4,{id:`sendresult`,children:c.jsx(n.code,{children:`sendResult`})}),`
`,c.jsxs(n.p,{children:[`Отправляет сообщение пользователя и возвращает полный объект `,c.jsx(n.code,{children:`AiGenerateResult`}),` (`,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, шаги инструментов и `,c.jsx(n.code,{children:`error`}),`), фиксируя ход при успехе.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult>`}),` — полный структурированный результат генерации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const turn = await chat.sendResult('Проверь наличие артикула SKU-10.')
`})}),`
`,c.jsx(n.h4,{id:`sendobject`,children:c.jsx(n.code,{children:`sendObject`})}),`
`,c.jsxs(n.p,{children:[`Отправляет сообщение пользователя, генерирует валидированный по схеме JSON-объект через `,c.jsx(n.code,{children:`Output.object()`}),`, сохраняет ход в историю и возвращает распарсенный объект.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема валидации (Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK, `,c.jsx(n.code,{children:`JSONSchema7`}),` или `,c.jsx(n.code,{children:`AiSchemaOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TOutput | undefined>`}),` — распарсенный объект по схеме или `,c.jsx(n.code,{children:`undefined`}),` при ошибке/отмене.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const summary = await chat.sendObject<{ action: string }>(
  {
    type: 'object',
    properties: { action: { type: 'string' } },
    required: ['action']
  },
  'Предложи следующий шаг.'
)
`})}),`
`,c.jsx(n.h4,{id:`sendobjectresult`,children:c.jsx(n.code,{children:`sendObjectResult`})}),`
`,c.jsxs(n.p,{children:[`Отправляет сообщение пользователя, генерирует объект по схеме, фиксирует ход при успехе и возвращает полный `,c.jsx(n.code,{children:`AiGenerateResult<TOutput>`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема или опции схемы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — полный результат генерации, включая `,c.jsx(n.code,{children:`output`}),` и `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await chat.sendObjectResult<{ approved: boolean }>(
  {
    type: 'object',
    properties: { approved: { type: 'boolean' } },
    required: ['approved']
  },
  'Разрешить деплой?'
)
`})}),`
`,c.jsx(n.h4,{id:`sendstream`,children:c.jsx(n.code,{children:`sendStream`})}),`
`,c.jsxs(n.p,{children:[`Потоково отдаёт текстовые фрагменты ответа ассистента и фиксирует ход в `,c.jsx(n.code,{children:`AiMessages`}),` после успешного завершения потока.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — асинхронный генератор непустых текстовых фрагментов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Напиши хокку.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h4,{id:`sendfullstream`,children:c.jsx(n.code,{children:`sendFullStream`})}),`
`,c.jsxs(n.p,{children:[`Потоково отдаёт типизированные события `,c.jsx(n.code,{children:`AiStreamEvent`}),` (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`), вызывает колбэки инструментов и фиксирует ход при завершении.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — асинхронный генератор типизированных событий потока.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Проанализируй заказ #7.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h3,{id:`перегенерация-и-редактирование-сообщений`,children:`Перегенерация и редактирование сообщений`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Перегенерирует ответ ассистента на последнее сообщение `,c.jsx(n.code,{children:`'user'`}),` и возвращает текст ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Перегенерирует ответ на последнее сообщение `,c.jsx(n.code,{children:`'user'`}),` и возвращает полный `,c.jsx(n.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Потоково перегенерирует текстовый ответ на последнее сообщение `,c.jsx(n.code,{children:`'user'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>`}),` — Потоково отдаёт события `,c.jsx(n.code,{children:`AiStreamEvent`}),` при перегенерации последнего ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Обновляет сообщение `,c.jsx(n.code,{children:`'user'`}),` по индексу `,c.jsx(n.code,{children:`index`}),`, отсекает последующие ходы при успехе и возвращает новый ответ ассистента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Обновляет сообщение `,c.jsx(n.code,{children:`'user'`}),` по индексу `,c.jsx(n.code,{children:`index`}),` и возвращает полный `,c.jsx(n.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Потоково генерирует новый ответ ассистента после редактирования сообщения `,c.jsx(n.code,{children:`'user'`}),` по индексу `,c.jsx(n.code,{children:`index`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aichatconfigoptions`,children:`AiChatConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...AiBaseConfigOptions`}),` — все опции `,c.jsx(n.code,{children:`AiConfig`}),` и начальной настройки `,c.jsx(n.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages?: ModelMessage[]`}),` — начальная история сообщений диалога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — опциональный лимит сообщений в скользящем окне истории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — удалять ли начальные не-пользовательские сообщения при обрезке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`concurrency?: AiChatConcurrency`}),` — политика конкурентности (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`commitPartialOnAbort?: boolean`}),` — сохранять ли частичный текст потока при отмене (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callbacks?: AiChatCallbacks`}),` — колбэки жизненного цикла (`,c.jsx(n.code,{children:`onMessagesChange`}),`, `,c.jsx(n.code,{children:`onStatusChange`}),`, `,c.jsx(n.code,{children:`onToolCall`}),`, `,c.jsx(n.code,{children:`onToolResult`}),`, `,c.jsx(n.code,{children:`onFinish`}),`, `,c.jsx(n.code,{children:`onError`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatsnapshot`,children:`AiChatSnapshot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`version: 1`}),` — версия формата снимка сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — опциональный текст системного prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: AiMessageEntry[]`}),` — массив записей сообщений с метаданными `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`usage`}),` и `,c.jsx(n.code,{children:`model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — опциональный лимит количества сообщений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — опциональный флаг обрезки до сообщения пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`totalUsage?: AiTotalUsage`}),` — опциональная суммарная статистика токенов за сессию.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};