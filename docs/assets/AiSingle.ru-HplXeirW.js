import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiSingle - Основной AI-клиент`}),`
`,c.jsx(t.h1,{id:`класс-aisingle`,children:`Класс AiSingle`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiSingle`}),` — это `,c.jsx(t.strong,{children:`основной однозапросовый AI-клиент`}),` пакета `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`, построенный поверх Vercel AI SDK (`,c.jsx(t.code,{children:`generateText`}),`, `,c.jsx(t.code,{children:`streamText`}),`, `,c.jsx(t.code,{children:`Output.object`}),`). Он спроектирован специально для одиночных stateless-запросов и лениво объединяет `,c.jsx(t.code,{children:`AiConfig`}),`, `,c.jsx(t.code,{children:`AiLogger`}),`, `,c.jsx(t.code,{children:`AiModel`}),`, `,c.jsx(t.code,{children:`AiRunner`}),`, `,c.jsx(t.code,{children:`AiTools`}),`, `,c.jsx(t.code,{children:`AiImages`}),`, `,c.jsx(t.code,{children:`AiFiles`}),`, `,c.jsx(t.code,{children:`AiContents`}),` и `,c.jsx(t.code,{children:`AiPrompt`}),`, поддерживая мультимодальный ввод, гарантированную генерацию JSON по схеме, многошаговый вызов инструментов (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`), сжатие изображений, кэширование провайдеров через `,c.jsx(t.code,{children:`AiProviders`}),`, нативные повторы и таймауты Vercel AI SDK (`,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`) и прозрачный доступ к статусу, ошибкам и расходу токенов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Однозапросовая архитектура (Stateless Single-Shot)`}),` — выполняет изолированный запрос без накопления истории диалога; метод `,c.jsx(t.code,{children:`reset()`}),` очищает буферы контекста, сохраняя инициализированную модель и инструменты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прозрачные ошибки, статус и расход токенов`}),` — методы `,c.jsx(t.code,{children:`generateResult()`}),`, `,c.jsx(t.code,{children:`generateObjectResult()`}),` и `,c.jsx(t.code,{children:`getLastResult()`}),` возвращают `,c.jsx(t.code,{children:`{ status, completed, text, output, usage, finishReason, toolCalls, toolResults, responseMessages, error }`}),` без проглатывания ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гарантированный JSON по схеме (Structured Output)`}),` — `,c.jsx(t.code,{children:`generateObject()`}),` и `,c.jsx(t.code,{children:`generateObjectResult()`}),` возвращают строго типизированный объект по схеме Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK или `,c.jsx(t.code,{children:`JSONSchema7`}),` через `,c.jsx(t.code,{children:`Output.object()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инструменты и цикл шагов (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`)`]}),` — управление инструментами через `,c.jsx(t.code,{children:`getTools()`}),` или опции конструктора с автоматическим циклом выполнения (`,c.jsx(t.code,{children:`stepCountIs(5)`}),` по умолчанию при активных инструментах).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нативные повторы, таймауты, потоковая генерация и сжатие`}),` — нативно пробрасывает `,c.jsx(t.code,{children:`maxRetries`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),` (как `,c.jsx(t.code,{children:`timeout`}),`) в `,c.jsx(t.code,{children:`generateText()`}),` и `,c.jsx(t.code,{children:`streamText()`}),` Vercel AI SDK, отдаёт текст и типизированные события через `,c.jsx(t.code,{children:`generateStream()`}),` и `,c.jsx(t.code,{children:`generateFullStream()`}),` и сжимает изображения при включённом `,c.jsx(t.code,{children:`compress`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiSingle(config?: AiBaseConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiBaseConfigOptions = {}`}),` — начальные опции конфигурации AI-клиента (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Возвращает менеджер `,c.jsx(t.code,{children:`AiConfig`}),` для чтения и изменения настроек клиента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Лениво инициализирует и возвращает менеджер текстового контекста `,c.jsx(t.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Лениво инициализирует и возвращает менеджер файловых вложений `,c.jsx(t.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Лениво инициализирует и возвращает менеджер изображений и сжатия `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последнего запроса или потока (`,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, `,c.jsx(t.code,{children:`error`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Лениво инициализирует и возвращает диагностический логгер `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Лениво инициализирует и возвращает менеджер языковой модели `,c.jsx(t.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Лениво инициализирует и возвращает менеджер системного prompt `,c.jsx(t.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Лениво инициализирует и возвращает исполнитель запросов `,c.jsx(t.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Лениво инициализирует и возвращает менеджер инструментов `,c.jsx(t.code,{children:`AiTools`}),` (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает суммарную статистику расхода токенов по завершённым запросам данного клиента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает накопленные prompt, изображения, файлы и текстовое содержимое и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику расхода токенов в ноль.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsx(t.h4,{id:`generate`,children:c.jsx(t.code,{children:`generate`})}),`
`,c.jsxs(t.p,{children:[`Выполняет одиночный запрос генерации ИИ через `,c.jsx(t.code,{children:`generateText()`}),` с нативным пробросом `,c.jsx(t.code,{children:`maxRetries`}),` и `,c.jsx(t.code,{children:`timeout`}),` в Vercel AI SDK и возвращает сгенерированный текст ответа.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = true`}),` — завершать ли процесс Node.js (`,c.jsx(t.code,{children:`process.exit(1)`}),`) при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — сгенерированный текст ответа (или `,c.jsx(t.code,{children:`''`}),` при отмене, отсутствии провайдера или ошибке при `,c.jsx(t.code,{children:`exitOnError = false`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const reply = await ai.generate('Опиши архитектуру.', false)
`})}),`
`,c.jsx(t.h4,{id:`generatefullstream`,children:c.jsx(t.code,{children:`generateFullStream`})}),`
`,c.jsxs(t.p,{children:[`Потоково возвращает типизированные события генерации (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`) через `,c.jsx(t.code,{children:`streamText()`}),`, пробрасывая зарегистрированные инструменты и сохраняя итоговые метаданные в `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены потоковой генерации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — асинхронный генератор типизированных событий потока.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Вычисли и объясни.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`generateobject`,children:c.jsx(t.code,{children:`generateObject`})}),`
`,c.jsxs(t.p,{children:[`Генерирует валидированный по схеме JSON-объект через `,c.jsx(t.code,{children:`Output.object()`}),` Vercel AI SDK и возвращает распарсенный объект.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема валидации (Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK, `,c.jsx(t.code,{children:`JSONSchema7`}),` или `,c.jsx(t.code,{children:`{ schema, name?, description? }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TOutput | undefined>`}),` — распарсенный объект по схеме или `,c.jsx(t.code,{children:`undefined`}),` при ошибке/отмене.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const lead = await ai.generateObject<{ name: string, urgent: boolean }>(
  {
    type: 'object',
    properties: {
      name: { type: 'string' },
      urgent: { type: 'boolean' }
    },
    required: ['name', 'urgent']
  },
  'Привет, я Алексей, у нас упал сервер!'
)
`})}),`
`,c.jsx(t.h4,{id:`generateobjectresult`,children:c.jsx(t.code,{children:`generateObjectResult`})}),`
`,c.jsxs(t.p,{children:[`Генерирует валидированный по схеме объект и возвращает полный результат `,c.jsx(t.code,{children:`AiGenerateResult<TOutput>`}),`, включающий `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, метаданные инструментов и `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема ответа или опции схемы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — полный структурированный результат генерации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const objectResult = await ai.generateObjectResult<{ category: string }>(
  {
    type: 'object',
    properties: { category: { type: 'string' } },
    required: ['category']
  },
  'Где мой возврат средств?'
)
`})}),`
`,c.jsx(t.h4,{id:`generateresult`,children:c.jsx(t.code,{children:`generateResult`})}),`
`,c.jsxs(t.p,{children:[`Выполняет одиночный запрос генерации и возвращает полный объект `,c.jsx(t.code,{children:`AiGenerateResult`}),` со статусом, текстом, расходом токенов (`,c.jsx(t.code,{children:`usage`}),`), причиной завершения (`,c.jsx(t.code,{children:`finishReason`}),`), вызовами инструментов и объектом ошибки (`,c.jsx(t.code,{children:`error`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult>`}),` — структурированный объект результата генерации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Классифицируй обращение.')
if (result.status === 'success') {
  console.log(result.text, result.usage?.totalTokens, result.finishReason)
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsx(t.h4,{id:`generatestream`,children:c.jsx(t.code,{children:`generateStream`})}),`
`,c.jsxs(t.p,{children:[`Потоково возвращает непустые текстовые фрагменты через `,c.jsx(t.code,{children:`streamText()`}),`, пробрасывая зарегистрированные инструменты и сохраняя итоговые метаданные в `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены потоковой генерации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — асинхронный генератор непустых текстовых чанков.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Назови 3 улучшения.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — опциональный уникальный идентификатор для кэширования экземпляра провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — имя провайдера, зарегистрированного в `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — идентификатор модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — пользовательский базовый URL API провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — пользовательские HTTP-заголовки для запросов к провайдеру.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — опции или переключатель сжатия изображений (`,c.jsx(t.code,{children:`true`}),` для настроек по умолчанию, `,c.jsx(t.code,{children:`false`}),` для отключения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxRetries?: number`}),` — максимальное количество повторных попыток, пробрасываемое в Vercel AI SDK (по умолчанию `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — опциональный таймаут запроса в миллисекундах, пробрасываемый как `,c.jsx(t.code,{children:`timeout`}),` в Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger?: AiLoggerOption`}),` — переключатель логгера или пользовательский обработчик (`,c.jsx(t.code,{children:`true`}),` по умолчанию, `,c.jsx(t.code,{children:`false`}),` для отключения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — дополнительные опции провайдера и генерации Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — начальный набор инструментов, доступных модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — начальная стратегия выбора инструмента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — начальное условие остановки или лимит шагов цикла инструментов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigenerateresult`,children:`AiGenerateResult`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: AiGenerateStatus`}),` — статус результата выполнения (`,c.jsx(t.code,{children:`'success' | 'error' | 'aborted' | 'no-model'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`completed: boolean`}),` — завершилась ли генерация успешно (`,c.jsx(t.code,{children:`status === 'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — сгенерированный текст ответа (пустая строка при отмене или ошибке).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: TOutput`}),` — сгенерированный структурированный объект при успешной генерации по схеме.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishReason?: FinishReason`}),` — причина завершения генерации модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — суммарная статистика расхода токенов по всем шагам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolCalls?: Array<TypedToolCall<ToolSet>>`}),` — вызовы инструментов по всем шагам, если выполнялись.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolResults?: Array<TypedToolResult<ToolSet>>`}),` — результаты выполнения инструментов по всем шагам, если выполнялись.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseMessages?: ModelMessage[]`}),` — сообщения ответа по всем шагам, если присутствуют.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — перехваченная ошибка или причина отмены при неуспешной генерации.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};