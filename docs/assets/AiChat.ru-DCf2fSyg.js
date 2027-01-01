import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiChat - Многоходовый AI чат-клиент`}),`
`,c.jsx(t.h1,{id:`класс-aichat`,children:`Класс AiChat`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiChat`}),` — это `,c.jsx(t.strong,{children:`многоходовый AI чат-клиент с управлением состоянием`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Расширяя `,c.jsx(t.code,{children:`AiBase`}),` менеджером истории диалога `,c.jsx(t.code,{children:`AiMessages`}),` и менеджером жизненного цикла `,c.jsx(t.code,{children:`AiChatLifecycle`}),` (статус, конкурентность и отмена запросов), он обеспечивает транзакционное сохранение ходов, генерацию JSON по схеме, сохранение многошаговых и клиентских `,c.jsx(t.code,{children:`tool-call`}),` вызовов в истории, редактирование прошлых сообщений с ветвлением, перегенерацию последнего ответа, четыре политики конкурентности (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, `,c.jsx(t.code,{children:`'allow'`}),`), headless-колбэки жизненного цикла, отмену активных запросов (`,c.jsx(t.code,{children:`abort()`}),`) и полную JSON-сериализацию сессии (`,c.jsx(t.code,{children:`toJSON()`}),` / `,c.jsx(t.code,{children:`fromJSON()`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Транзакционная история диалога`}),` — добавляет сообщения пользователя, инструментов и ассистента в `,c.jsx(t.code,{children:`AiMessages`}),` и очищает вложения текущего хода только после успешного завершения (или частичной отмены при `,c.jsx(t.code,{children:`commitPartialOnAbort: true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Перегенерация и редактирование ветки`}),` — методы `,c.jsx(t.code,{children:`regenerate*()`}),` и `,c.jsx(t.code,{children:`editMessage*()`}),` атомарно обновляют историю с выбранного хода, не повреждая текущий диалог при ошибке или отмене.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкий контроль конкурентности`}),` — поддерживает режимы `,c.jsx(t.code,{children:`'reject'`}),` (по умолчанию), `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` (очередь FIFO) и `,c.jsx(t.code,{children:`'allow'`}),` для перекрывающихся запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Headless-колбэки и сериализация`}),` — уведомляет `,c.jsx(t.code,{children:`AiChatCallbacks`}),` (`,c.jsx(t.code,{children:`onMessagesChange`}),`, `,c.jsx(t.code,{children:`onStatusChange`}),`, `,c.jsx(t.code,{children:`onToolCall`}),`, `,c.jsx(t.code,{children:`onToolResult`}),`, `,c.jsx(t.code,{children:`onFinish`}),`, `,c.jsx(t.code,{children:`onError`}),`) и сохраняет/восстанавливает сессию через `,c.jsx(t.code,{children:`toJSON()`}),` и `,c.jsx(t.code,{children:`fromJSON()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiChat(config?: AiChatConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiChatConfigOptions = {}`}),` — начальные опции конфигурации клиента, инструментов, истории (`,c.jsx(t.code,{children:`messages`}),`, `,c.jsx(t.code,{children:`maxMessages`}),`, `,c.jsx(t.code,{children:`trimToUserStart`}),`), `,c.jsx(t.code,{children:`concurrency`}),`, `,c.jsx(t.code,{children:`commitPartialOnAbort`}),` и `,c.jsx(t.code,{children:`callbacks`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-состояния-и-доступ-к-менеджерам`,children:`Проверки состояния и доступ к менеджерам`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCommitPartialOnAbort(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если частичный текст потока сохраняется в историю при отмене.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGenerating(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если в данный момент выполняется хотя бы один запрос чата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCallbacks(): AiChatCallbacks`}),` — Возвращает поверхностную копию зарегистрированных колбэков жизненного цикла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Возвращает активную политику конкурентности (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` или `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Возвращает унаследованный менеджер конфигурации `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Лениво создаёт и возвращает менеджер текстового контекста `,c.jsx(t.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Лениво создаёт и возвращает менеджер файловых вложений `,c.jsx(t.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Лениво создаёт и возвращает менеджер изображений `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последнего запроса или потока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLifecycle(): AiChatLifecycle`}),` — Возвращает менеджер жизненного цикла `,c.jsx(t.code,{children:`AiChatLifecycle`}),`, управляющий статусом, слотами конкурентности и активными контроллерами отмены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Лениво создаёт и возвращает диагностический логгер `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessages(): AiMessages`}),` — Лениво создаёт и возвращает менеджер истории сообщений `,c.jsx(t.code,{children:`AiMessages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Лениво создаёт и возвращает менеджер языковой модели `,c.jsx(t.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Лениво создаёт и возвращает менеджер системного prompt `,c.jsx(t.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Лениво создаёт и возвращает движок выполнения `,c.jsx(t.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): AiChatStatus`}),` — Возвращает текущий статус чата (`,c.jsx(t.code,{children:`'idle'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'streaming'`}),` или `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Лениво создаёт и возвращает менеджер инструментов `,c.jsx(t.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает суммарную статистику расхода токенов за сессию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-жизненный-цикл-и-сериализация-сессии`,children:`Настройка, жизненный цикл и сериализация сессии`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbacks(callbacks?: AiChatCallbacks): this`}),` — Заменяет зарегистрированные колбэки жизненного цикла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommitPartialOnAbort(commitPartialOnAbort: boolean): this`}),` — Включает или отключает сохранение частичного текста при отмене потока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Изменяет политику конкурентности для одновременных запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает системный prompt, вложения ввода и всю историю сообщений диалога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetMessages(): this`}),` — Очищает только историю сообщений, сохраняя системный prompt, инструменты и конфигурацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику расхода токенов в ноль.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(reason?: unknown): this`}),` — Отменяет все активные вызовы `,c.jsx(t.code,{children:`send*()`}),`, `,c.jsx(t.code,{children:`regenerate*()`}),` и `,c.jsx(t.code,{children:`editMessage*()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): AiChatSnapshot`}),` — Экспортирует системный prompt, сообщения с метаданными, лимиты истории и расход токенов в JSON-снимок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fromJSON(snapshot: AiChatSnapshot): this`}),` — Восстанавливает историю, системный prompt и счётчики токенов из снимка (очищая старый prompt/usage, если они отсутствуют в `,c.jsx(t.code,{children:`snapshot`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`отправка-сообщений`,children:`Отправка сообщений`}),`
`,c.jsx(t.h4,{id:`send`,children:c.jsx(t.code,{children:`send`})}),`
`,c.jsxs(t.p,{children:[`Отправляет сообщение пользователя, сохраняет ход в `,c.jsx(t.code,{children:`AiMessages`}),` при успехе, очищает вложения хода и возвращает текст ответа ассистента.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — текст сообщения пользователя (опционален при наличии вложений/контекста).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — текст ответа ассистента (или `,c.jsx(t.code,{children:`''`}),` при ошибке/отмене).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const answer = await chat.send('Объясни условные типы в TypeScript.')
`})}),`
`,c.jsx(t.h4,{id:`sendresult`,children:c.jsx(t.code,{children:`sendResult`})}),`
`,c.jsxs(t.p,{children:[`Отправляет сообщение пользователя и возвращает полный объект `,c.jsx(t.code,{children:`AiGenerateResult`}),` (`,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, шаги инструментов и `,c.jsx(t.code,{children:`error`}),`), фиксируя ход при успехе.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult>`}),` — полный структурированный результат генерации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const turn = await chat.sendResult('Проверь наличие артикула SKU-10.')
`})}),`
`,c.jsx(t.h4,{id:`sendobject`,children:c.jsx(t.code,{children:`sendObject`})}),`
`,c.jsxs(t.p,{children:[`Отправляет сообщение пользователя, генерирует валидированный по схеме JSON-объект через `,c.jsx(t.code,{children:`Output.object()`}),`, сохраняет ход в историю и возвращает распарсенный объект.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема валидации (Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK, `,c.jsx(t.code,{children:`JSONSchema7`}),` или `,c.jsx(t.code,{children:`AiSchemaOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TOutput | undefined>`}),` — распарсенный объект по схеме или `,c.jsx(t.code,{children:`undefined`}),` при ошибке/отмене.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const summary = await chat.sendObject<{ action: string }>(
  {
    type: 'object',
    properties: { action: { type: 'string' } },
    required: ['action']
  },
  'Предложи следующий шаг.'
)
`})}),`
`,c.jsx(t.h4,{id:`sendobjectresult`,children:c.jsx(t.code,{children:`sendObjectResult`})}),`
`,c.jsxs(t.p,{children:[`Отправляет сообщение пользователя, генерирует объект по схеме, фиксирует ход при успехе и возвращает полный `,c.jsx(t.code,{children:`AiGenerateResult<TOutput>`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема или опции схемы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — полный результат генерации, включая `,c.jsx(t.code,{children:`output`}),` и `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await chat.sendObjectResult<{ approved: boolean }>(
  {
    type: 'object',
    properties: { approved: { type: 'boolean' } },
    required: ['approved']
  },
  'Разрешить деплой?'
)
`})}),`
`,c.jsx(t.h4,{id:`sendstream`,children:c.jsx(t.code,{children:`sendStream`})}),`
`,c.jsxs(t.p,{children:[`Потоково отдаёт текстовые фрагменты ответа ассистента и фиксирует ход в `,c.jsx(t.code,{children:`AiMessages`}),` после успешного завершения потока.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — асинхронный генератор непустых текстовых фрагментов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Напиши хокку.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h4,{id:`sendfullstream`,children:c.jsx(t.code,{children:`sendFullStream`})}),`
`,c.jsxs(t.p,{children:[`Потоково отдаёт типизированные события `,c.jsx(t.code,{children:`AiStreamEvent`}),` (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`), вызывает колбэки инструментов и фиксирует ход при завершении.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — текст сообщения пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — асинхронный генератор типизированных событий потока.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Проанализируй заказ #7.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h3,{id:`перегенерация-и-редактирование-сообщений`,children:`Перегенерация и редактирование сообщений`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Перегенерирует ответ ассистента на последнее сообщение `,c.jsx(t.code,{children:`'user'`}),` и возвращает текст ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Перегенерирует ответ на последнее сообщение `,c.jsx(t.code,{children:`'user'`}),` и возвращает полный `,c.jsx(t.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Потоково перегенерирует текстовый ответ на последнее сообщение `,c.jsx(t.code,{children:`'user'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>`}),` — Потоково отдаёт события `,c.jsx(t.code,{children:`AiStreamEvent`}),` при перегенерации последнего ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Обновляет сообщение `,c.jsx(t.code,{children:`'user'`}),` по индексу `,c.jsx(t.code,{children:`index`}),`, отсекает последующие ходы при успехе и возвращает новый ответ ассистента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Обновляет сообщение `,c.jsx(t.code,{children:`'user'`}),` по индексу `,c.jsx(t.code,{children:`index`}),` и возвращает полный `,c.jsx(t.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Потоково генерирует новый ответ ассистента после редактирования сообщения `,c.jsx(t.code,{children:`'user'`}),` по индексу `,c.jsx(t.code,{children:`index`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aichatconfigoptions`,children:`AiChatConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...AiBaseConfigOptions`}),` — все опции `,c.jsx(t.code,{children:`AiConfig`}),` и начальной настройки `,c.jsx(t.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages?: ModelMessage[]`}),` — начальная история сообщений диалога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — опциональный лимит сообщений в скользящем окне истории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — удалять ли начальные не-пользовательские сообщения при обрезке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`concurrency?: AiChatConcurrency`}),` — политика конкурентности (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`commitPartialOnAbort?: boolean`}),` — сохранять ли частичный текст потока при отмене (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callbacks?: AiChatCallbacks`}),` — колбэки жизненного цикла (`,c.jsx(t.code,{children:`onMessagesChange`}),`, `,c.jsx(t.code,{children:`onStatusChange`}),`, `,c.jsx(t.code,{children:`onToolCall`}),`, `,c.jsx(t.code,{children:`onToolResult`}),`, `,c.jsx(t.code,{children:`onFinish`}),`, `,c.jsx(t.code,{children:`onError`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatsnapshot`,children:`AiChatSnapshot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`version: 1`}),` — версия формата снимка сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — опциональный текст системного prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: AiMessageEntry[]`}),` — массив записей сообщений с метаданными `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`usage`}),` и `,c.jsx(t.code,{children:`model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — опциональный лимит количества сообщений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — опциональный флаг обрезки до сообщения пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`totalUsage?: AiTotalUsage`}),` — опциональная суммарная статистика токенов за сессию.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};