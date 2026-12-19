import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiSingle - Основной AI-клиент`}),`
`,c.jsx(n.h1,{id:`класс-aisingle`,children:`Класс AiSingle`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiSingle`}),` — это `,c.jsx(n.strong,{children:`основной однозапросовый AI-клиент`}),` пакета `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`, построенный поверх Vercel AI SDK (`,c.jsx(n.code,{children:`generateText`}),`, `,c.jsx(n.code,{children:`streamText`}),`, `,c.jsx(n.code,{children:`Output.object`}),`). Он спроектирован специально для одиночных stateless-запросов и лениво объединяет `,c.jsx(n.code,{children:`AiConfig`}),`, `,c.jsx(n.code,{children:`AiLogger`}),`, `,c.jsx(n.code,{children:`AiModel`}),`, `,c.jsx(n.code,{children:`AiRunner`}),`, `,c.jsx(n.code,{children:`AiTools`}),`, `,c.jsx(n.code,{children:`AiImages`}),`, `,c.jsx(n.code,{children:`AiFiles`}),`, `,c.jsx(n.code,{children:`AiContents`}),` и `,c.jsx(n.code,{children:`AiPrompt`}),`, поддерживая мультимодальный ввод, гарантированную генерацию JSON по схеме, многошаговый вызов инструментов (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`), сжатие изображений, кэширование провайдеров через `,c.jsx(n.code,{children:`AiProviders`}),`, нативные повторы и таймауты Vercel AI SDK (`,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`) и прозрачный доступ к статусу, ошибкам и расходу токенов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Однозапросовая архитектура (Stateless Single-Shot)`}),` — выполняет изолированный запрос без накопления истории диалога; метод `,c.jsx(n.code,{children:`reset()`}),` очищает буферы контекста, сохраняя инициализированную модель и инструменты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прозрачные ошибки, статус и расход токенов`}),` — методы `,c.jsx(n.code,{children:`generateResult()`}),`, `,c.jsx(n.code,{children:`generateObjectResult()`}),` и `,c.jsx(n.code,{children:`getLastResult()`}),` возвращают `,c.jsx(n.code,{children:`{ status, completed, text, output, usage, finishReason, toolCalls, toolResults, responseMessages, error }`}),` без проглатывания ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гарантированный JSON по схеме (Structured Output)`}),` — `,c.jsx(n.code,{children:`generateObject()`}),` и `,c.jsx(n.code,{children:`generateObjectResult()`}),` возвращают строго типизированный объект по схеме Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK или `,c.jsx(n.code,{children:`JSONSchema7`}),` через `,c.jsx(n.code,{children:`Output.object()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инструменты и цикл шагов (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`)`]}),` — управление инструментами через `,c.jsx(n.code,{children:`getTools()`}),` или опции конструктора с автоматическим циклом выполнения (`,c.jsx(n.code,{children:`stepCountIs(5)`}),` по умолчанию при активных инструментах).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нативные повторы, таймауты, потоковая генерация и сжатие`}),` — нативно пробрасывает `,c.jsx(n.code,{children:`maxRetries`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),` (как `,c.jsx(n.code,{children:`timeout`}),`) в `,c.jsx(n.code,{children:`generateText()`}),` и `,c.jsx(n.code,{children:`streamText()`}),` Vercel AI SDK, отдаёт текст и типизированные события через `,c.jsx(n.code,{children:`generateStream()`}),` и `,c.jsx(n.code,{children:`generateFullStream()`}),` и сжимает изображения при включённом `,c.jsx(n.code,{children:`compress`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiSingle(config?: AiBaseConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiBaseConfigOptions = {}`}),` — начальные опции конфигурации AI-клиента (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Возвращает менеджер `,c.jsx(n.code,{children:`AiConfig`}),` для чтения и изменения настроек клиента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Лениво инициализирует и возвращает менеджер текстового контекста `,c.jsx(n.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Лениво инициализирует и возвращает менеджер файловых вложений `,c.jsx(n.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Лениво инициализирует и возвращает менеджер изображений и сжатия `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последнего запроса или потока (`,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, `,c.jsx(n.code,{children:`error`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Лениво инициализирует и возвращает диагностический логгер `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Лениво инициализирует и возвращает менеджер языковой модели `,c.jsx(n.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Лениво инициализирует и возвращает менеджер системного prompt `,c.jsx(n.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Лениво инициализирует и возвращает исполнитель запросов `,c.jsx(n.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Лениво инициализирует и возвращает менеджер инструментов `,c.jsx(n.code,{children:`AiTools`}),` (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает суммарную статистику расхода токенов по завершённым запросам данного клиента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает накопленные prompt, изображения, файлы и текстовое содержимое и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику расхода токенов в ноль.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsx(n.h4,{id:`generate`,children:c.jsx(n.code,{children:`generate`})}),`
`,c.jsxs(n.p,{children:[`Выполняет одиночный запрос генерации ИИ через `,c.jsx(n.code,{children:`generateText()`}),` с нативным пробросом `,c.jsx(n.code,{children:`maxRetries`}),` и `,c.jsx(n.code,{children:`timeout`}),` в Vercel AI SDK и возвращает сгенерированный текст ответа.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = true`}),` — завершать ли процесс Node.js (`,c.jsx(n.code,{children:`process.exit(1)`}),`) при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — сгенерированный текст ответа (или `,c.jsx(n.code,{children:`''`}),` при отмене, отсутствии провайдера или ошибке при `,c.jsx(n.code,{children:`exitOnError = false`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const reply = await ai.generate('Опиши архитектуру.', false)
`})}),`
`,c.jsx(n.h4,{id:`generatefullstream`,children:c.jsx(n.code,{children:`generateFullStream`})}),`
`,c.jsxs(n.p,{children:[`Потоково возвращает типизированные события генерации (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`) через `,c.jsx(n.code,{children:`streamText()`}),`, пробрасывая зарегистрированные инструменты и сохраняя итоговые метаданные в `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены потоковой генерации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — асинхронный генератор типизированных событий потока.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Вычисли и объясни.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`generateobject`,children:c.jsx(n.code,{children:`generateObject`})}),`
`,c.jsxs(n.p,{children:[`Генерирует валидированный по схеме JSON-объект через `,c.jsx(n.code,{children:`Output.object()`}),` Vercel AI SDK и возвращает распарсенный объект.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема валидации (Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK, `,c.jsx(n.code,{children:`JSONSchema7`}),` или `,c.jsx(n.code,{children:`{ schema, name?, description? }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TOutput | undefined>`}),` — распарсенный объект по схеме или `,c.jsx(n.code,{children:`undefined`}),` при ошибке/отмене.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const lead = await ai.generateObject<{ name: string, urgent: boolean }>(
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
`,c.jsx(n.h4,{id:`generateobjectresult`,children:c.jsx(n.code,{children:`generateObjectResult`})}),`
`,c.jsxs(n.p,{children:[`Генерирует валидированный по схеме объект и возвращает полный результат `,c.jsx(n.code,{children:`AiGenerateResult<TOutput>`}),`, включающий `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, метаданные инструментов и `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — целевая схема ответа или опции схемы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — полный структурированный результат генерации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const objectResult = await ai.generateObjectResult<{ category: string }>(
  {
    type: 'object',
    properties: { category: { type: 'string' } },
    required: ['category']
  },
  'Где мой возврат средств?'
)
`})}),`
`,c.jsx(n.h4,{id:`generateresult`,children:c.jsx(n.code,{children:`generateResult`})}),`
`,c.jsxs(n.p,{children:[`Выполняет одиночный запрос генерации и возвращает полный объект `,c.jsx(n.code,{children:`AiGenerateResult`}),` со статусом, текстом, расходом токенов (`,c.jsx(n.code,{children:`usage`}),`), причиной завершения (`,c.jsx(n.code,{children:`finishReason`}),`), вызовами инструментов и объектом ошибки (`,c.jsx(n.code,{children:`error`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — завершать ли процесс при неустранимой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены генерации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult>`}),` — структурированный объект результата генерации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Классифицируй обращение.')
if (result.status === 'success') {
  console.log(result.text, result.usage?.totalTokens, result.finishReason)
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsx(n.h4,{id:`generatestream`,children:c.jsx(n.code,{children:`generateStream`})}),`
`,c.jsxs(n.p,{children:[`Потоково возвращает непустые текстовые фрагменты через `,c.jsx(n.code,{children:`streamText()`}),`, пробрасывая зарегистрированные инструменты и сохраняя итоговые метаданные в `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — динамический пользовательский ввод (опционален при заполненном контексте или вложениях).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный сигнал отмены потоковой генерации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — асинхронный генератор непустых текстовых чанков.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Назови 3 улучшения.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — опциональный уникальный идентификатор для кэширования экземпляра провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — имя провайдера, зарегистрированного в `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — идентификатор модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — пользовательский базовый URL API провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — пользовательские HTTP-заголовки для запросов к провайдеру.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — опции или переключатель сжатия изображений (`,c.jsx(n.code,{children:`true`}),` для настроек по умолчанию, `,c.jsx(n.code,{children:`false`}),` для отключения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxRetries?: number`}),` — максимальное количество повторных попыток, пробрасываемое в Vercel AI SDK (по умолчанию `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — опциональный таймаут запроса в миллисекундах, пробрасываемый как `,c.jsx(n.code,{children:`timeout`}),` в Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger?: AiLoggerOption`}),` — переключатель логгера или пользовательский обработчик (`,c.jsx(n.code,{children:`true`}),` по умолчанию, `,c.jsx(n.code,{children:`false`}),` для отключения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — дополнительные опции провайдера и генерации Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — начальный набор инструментов, доступных модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — начальная стратегия выбора инструмента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — начальное условие остановки или лимит шагов цикла инструментов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigenerateresult`,children:`AiGenerateResult`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: AiGenerateStatus`}),` — статус результата выполнения (`,c.jsx(n.code,{children:`'success' | 'error' | 'aborted' | 'no-model'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`completed: boolean`}),` — завершилась ли генерация успешно (`,c.jsx(n.code,{children:`status === 'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — сгенерированный текст ответа (пустая строка при отмене или ошибке).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: TOutput`}),` — сгенерированный структурированный объект при успешной генерации по схеме.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishReason?: FinishReason`}),` — причина завершения генерации модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — суммарная статистика расхода токенов по всем шагам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolCalls?: Array<TypedToolCall<ToolSet>>`}),` — вызовы инструментов по всем шагам, если выполнялись.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolResults?: Array<TypedToolResult<ToolSet>>`}),` — результаты выполнения инструментов по всем шагам, если выполнялись.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseMessages?: ModelMessage[]`}),` — сообщения ответа по всем шагам, если присутствуют.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — перехваченная ошибка или причина отмены при неуспешной генерации.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};