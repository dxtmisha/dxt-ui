import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiRunner - Движок генерации и потоков`}),`
`,c.jsx(t.h1,{id:`класс-airunner`,children:`Класс AiRunner`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiRunner`}),` — это базовый `,c.jsx(t.strong,{children:`движок выполнения генерации и потоковой передачи`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Он координирует ленивую инициализацию модели (`,c.jsx(t.code,{children:`AiModel`}),`), хуки подготовки перед запросом (например, сжатие изображений), вызовы `,c.jsx(t.code,{children:`generateText()`}),` и `,c.jsx(t.code,{children:`streamText()`}),` из Vercel AI SDK, нативный проброс `,c.jsx(t.code,{children:`maxRetries`}),` и `,c.jsx(t.code,{children:`timeout`}),`, связывание `,c.jsx(t.code,{children:`AbortSignal`}),` через `,c.jsx(t.code,{children:`linkAbortSignals`}),`, унифицированную потоковую передачу (`,c.jsx(t.code,{children:`generateStream()`}),` / `,c.jsx(t.code,{children:`generateFullStream()`}),`), суммарный учёт токенов и диагностическое логирование (`,c.jsx(t.code,{children:`AiLogger`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый конвейер выполнения`}),` — обслуживает текстовую, структурированную (JSON по схеме), инструментальную и потоковую генерацию для `,c.jsx(t.code,{children:`AiSingle`}),` и `,c.jsx(t.code,{children:`AiChat`}),` через единый жизненный цикл `,c.jsx(t.code,{children:`executeStream()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нативные повторы и таймауты Vercel AI SDK`}),` — передаёт нормализованные `,c.jsx(t.code,{children:`maxRetries`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),` (как `,c.jsx(t.code,{children:`timeout`}),`) напрямую в `,c.jsx(t.code,{children:`generateText()`}),` и `,c.jsx(t.code,{children:`streamText()`}),`, не затирая пользовательские переопределения из `,c.jsx(t.code,{children:`config.options`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Связывание сигналов отмены и разделение с таймаутом`}),` — объединяет `,c.jsx(t.code,{children:`config.options.abortSignal`}),` и сигнал вызова `,c.jsx(t.code,{children:`abortSignal`}),` через `,c.jsx(t.code,{children:`linkAbortSignals`}),` с автоматической очисткой слушателей в `,c.jsx(t.code,{children:`finally`}),`, чётко различая отмену пользователем (`,c.jsx(t.code,{children:`status: 'aborted'`}),`) и таймауты/ошибки провайдера (`,c.jsx(t.code,{children:`status: 'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Устойчивый сбор метаданных и защитные снимки`}),` — параллельно извлекает метаданные потока (`,c.jsx(t.code,{children:`finishReason`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`toolCalls`}),`, `,c.jsx(t.code,{children:`toolResults`}),`, `,c.jsx(t.code,{children:`responseMessages`}),`) через `,c.jsx(t.code,{children:`Promise.allSettled`}),`, суммирует расход токенов в `,c.jsx(t.code,{children:`getTotalUsage()`}),` и возвращает защитные копии из `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiRunner(
  config: AiConfig,
  model: AiModel,
  logger: AiLogger
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — менеджер конфигурации клиента (`,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, заголовки, параметры вызова).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: AiModel`}),` — менеджер языковой модели, разрешающий активный `,c.jsx(t.code,{children:`LanguageModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger: AiLogger`}),` — экземпляр диагностического логгера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние-результата-и-токенов`,children:`Состояние результата и токенов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последнего завершённого, ошибочного или отменённого запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает защитную копию суммарного расхода токенов (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`, `,c.jsx(t.code,{children:`totalTokens`}),`, `,c.jsx(t.code,{children:`requests`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTotalUsage(usage?: Partial<AiTotalUsage>): this`}),` — Восстанавливает или перезаписывает суммарную статистику токенов (нормализуя некорректные числа в `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику токенов в ноль.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`выполнение-генерации`,children:`Выполнение генерации`}),`
`,c.jsx(t.h4,{id:`generate`,children:c.jsx(t.code,{children:`generate`})}),`
`,c.jsxs(t.p,{children:[`Выполняет непотоковую генерацию через `,c.jsx(t.code,{children:`generateText()`}),` Vercel AI SDK с нативным пробросом `,c.jsx(t.code,{children:`maxRetries`}),` и `,c.jsx(t.code,{children:`timeout`}),`, опциональным структурированным `,c.jsx(t.code,{children:`output`}),`, инструментами, связанными сигналами отмены и полным отчётом о статусе, токенах и ошибках.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — функция сборки `,c.jsx(t.code,{children:`ModelMessage[]`}),` после завершения `,c.jsx(t.code,{children:`onBeforeRequest`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerGenerateOptions<TOutput> = {}`}),` — опциональные настройки `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, `,c.jsx(t.code,{children:`exitOnError`}),` и `,c.jsx(t.code,{children:`onBeforeRequest`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — структурированный результат со статусом, текстом, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, шагами инструментов, `,c.jsx(t.code,{children:`responseMessages`}),` и `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await runner.generate(
  () => [{ role: 'user', content: 'Кратко опиши чистую архитектуру.' }],
  { system: 'Ответь в двух предложениях.' }
)
`})}),`
`,c.jsx(t.h4,{id:`generatefullstream`,children:c.jsx(t.code,{children:`generateFullStream`})}),`
`,c.jsxs(t.p,{children:[`Выполняет потоковую генерацию через `,c.jsx(t.code,{children:`streamText()`}),` Vercel AI SDK (предпочитая `,c.jsx(t.code,{children:`result.stream`}),` с откатом на `,c.jsx(t.code,{children:`result.fullStream`}),` / `,c.jsx(t.code,{children:`result.textStream`}),`) и отдаёт нормализованные события `,c.jsx(t.code,{children:`AiStreamEvent`}),` (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — функция сборки `,c.jsx(t.code,{children:`ModelMessage[]`}),` после завершения `,c.jsx(t.code,{children:`onBeforeRequest`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerStreamOptions = {}`}),` — опциональные настройки `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, `,c.jsx(t.code,{children:`onBeforeRequest`}),`, `,c.jsx(t.code,{children:`onStart`}),` и `,c.jsx(t.code,{children:`onError`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — асинхронный генератор типизированных событий потока.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'Вычисли 12 * 14' }])) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`generatestream`,children:c.jsx(t.code,{children:`generateStream`})}),`
`,c.jsxs(t.p,{children:[`Выполняет потоковую генерацию через `,c.jsx(t.code,{children:`streamText()`}),` Vercel AI SDK по единому жизненному циклу потока, отдавая непустые текстовые фрагменты и сохраняя итоговые метаданные в `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — функция сборки `,c.jsx(t.code,{children:`ModelMessage[]`}),` после завершения `,c.jsx(t.code,{children:`onBeforeRequest`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerStreamOptions = {}`}),` — опциональные параметры потока и колбэки жизненного цикла.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — асинхронный генератор непустых текстовых чанков.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'Привет!' }])) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`airunnergenerateoptions`,children:`AiRunnerGenerateOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — опциональный системный prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: AiToolCallParams`}),` — опциональные параметры инструментов (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: OutputInterface<TOutput>`}),` — опциональная спецификация структурированного вывода Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены, объединяемый с `,c.jsx(t.code,{children:`config.options.abortSignal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError?: boolean`}),` — завершать ли процесс через `,c.jsx(t.code,{children:`process.exit(1)`}),` при неустранимой ошибке в Node.js.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — опциональный асинхронный хук перед вызовом `,c.jsx(t.code,{children:`generateText()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`airunnerstreamoptions`,children:`AiRunnerStreamOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — опциональный системный prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: AiToolCallParams`}),` — опциональные параметры инструментов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены потока, объединяемый с `,c.jsx(t.code,{children:`config.options.abortSignal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — опциональный асинхронный хук перед запуском потока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onStart?: () => void`}),` — колбэк при старте `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onError?: (error: unknown) => void`}),` — колбэк, вызываемый один раз при ошибке потока (не вызывается при отмене пользователем).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};