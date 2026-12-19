import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiRunner - Движок генерации и потоков`}),`
`,c.jsx(n.h1,{id:`класс-airunner`,children:`Класс AiRunner`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiRunner`}),` — это базовый `,c.jsx(n.strong,{children:`движок выполнения генерации и потоковой передачи`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Он координирует ленивую инициализацию модели (`,c.jsx(n.code,{children:`AiModel`}),`), хуки подготовки перед запросом (например, сжатие изображений), вызовы `,c.jsx(n.code,{children:`generateText()`}),` и `,c.jsx(n.code,{children:`streamText()`}),` из Vercel AI SDK, нативный проброс `,c.jsx(n.code,{children:`maxRetries`}),` и `,c.jsx(n.code,{children:`timeout`}),`, связывание `,c.jsx(n.code,{children:`AbortSignal`}),` через `,c.jsx(n.code,{children:`linkAbortSignals`}),`, унифицированную потоковую передачу (`,c.jsx(n.code,{children:`generateStream()`}),` / `,c.jsx(n.code,{children:`generateFullStream()`}),`), суммарный учёт токенов и диагностическое логирование (`,c.jsx(n.code,{children:`AiLogger`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый конвейер выполнения`}),` — обслуживает текстовую, структурированную (JSON по схеме), инструментальную и потоковую генерацию для `,c.jsx(n.code,{children:`AiSingle`}),` и `,c.jsx(n.code,{children:`AiChat`}),` через единый жизненный цикл `,c.jsx(n.code,{children:`executeStream()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нативные повторы и таймауты Vercel AI SDK`}),` — передаёт нормализованные `,c.jsx(n.code,{children:`maxRetries`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),` (как `,c.jsx(n.code,{children:`timeout`}),`) напрямую в `,c.jsx(n.code,{children:`generateText()`}),` и `,c.jsx(n.code,{children:`streamText()`}),`, не затирая пользовательские переопределения из `,c.jsx(n.code,{children:`config.options`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Связывание сигналов отмены и разделение с таймаутом`}),` — объединяет `,c.jsx(n.code,{children:`config.options.abortSignal`}),` и сигнал вызова `,c.jsx(n.code,{children:`abortSignal`}),` через `,c.jsx(n.code,{children:`linkAbortSignals`}),` с автоматической очисткой слушателей в `,c.jsx(n.code,{children:`finally`}),`, чётко различая отмену пользователем (`,c.jsx(n.code,{children:`status: 'aborted'`}),`) и таймауты/ошибки провайдера (`,c.jsx(n.code,{children:`status: 'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устойчивый сбор метаданных и защитные снимки`}),` — параллельно извлекает метаданные потока (`,c.jsx(n.code,{children:`finishReason`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`toolCalls`}),`, `,c.jsx(n.code,{children:`toolResults`}),`, `,c.jsx(n.code,{children:`responseMessages`}),`) через `,c.jsx(n.code,{children:`Promise.allSettled`}),`, суммирует расход токенов в `,c.jsx(n.code,{children:`getTotalUsage()`}),` и возвращает защитные копии из `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiRunner(
  config: AiConfig,
  model: AiModel,
  logger: AiLogger
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — менеджер конфигурации клиента (`,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, заголовки, параметры вызова).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: AiModel`}),` — менеджер языковой модели, разрешающий активный `,c.jsx(n.code,{children:`LanguageModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger: AiLogger`}),` — экземпляр диагностического логгера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние-результата-и-токенов`,children:`Состояние результата и токенов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Возвращает защитную копию результата последнего завершённого, ошибочного или отменённого запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Возвращает защитную копию суммарного расхода токенов (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`, `,c.jsx(n.code,{children:`totalTokens`}),`, `,c.jsx(n.code,{children:`requests`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTotalUsage(usage?: Partial<AiTotalUsage>): this`}),` — Восстанавливает или перезаписывает суммарную статистику токенов (нормализуя некорректные числа в `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Сбрасывает суммарную статистику токенов в ноль.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`выполнение-генерации`,children:`Выполнение генерации`}),`
`,c.jsx(n.h4,{id:`generate`,children:c.jsx(n.code,{children:`generate`})}),`
`,c.jsxs(n.p,{children:[`Выполняет непотоковую генерацию через `,c.jsx(n.code,{children:`generateText()`}),` Vercel AI SDK с нативным пробросом `,c.jsx(n.code,{children:`maxRetries`}),` и `,c.jsx(n.code,{children:`timeout`}),`, опциональным структурированным `,c.jsx(n.code,{children:`output`}),`, инструментами, связанными сигналами отмены и полным отчётом о статусе, токенах и ошибках.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — функция сборки `,c.jsx(n.code,{children:`ModelMessage[]`}),` после завершения `,c.jsx(n.code,{children:`onBeforeRequest`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerGenerateOptions<TOutput> = {}`}),` — опциональные настройки `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, `,c.jsx(n.code,{children:`exitOnError`}),` и `,c.jsx(n.code,{children:`onBeforeRequest`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — структурированный результат со статусом, текстом, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, шагами инструментов, `,c.jsx(n.code,{children:`responseMessages`}),` и `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await runner.generate(
  () => [{ role: 'user', content: 'Кратко опиши чистую архитектуру.' }],
  { system: 'Ответь в двух предложениях.' }
)
`})}),`
`,c.jsx(n.h4,{id:`generatefullstream`,children:c.jsx(n.code,{children:`generateFullStream`})}),`
`,c.jsxs(n.p,{children:[`Выполняет потоковую генерацию через `,c.jsx(n.code,{children:`streamText()`}),` Vercel AI SDK (предпочитая `,c.jsx(n.code,{children:`result.stream`}),` с откатом на `,c.jsx(n.code,{children:`result.fullStream`}),` / `,c.jsx(n.code,{children:`result.textStream`}),`) и отдаёт нормализованные события `,c.jsx(n.code,{children:`AiStreamEvent`}),` (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — функция сборки `,c.jsx(n.code,{children:`ModelMessage[]`}),` после завершения `,c.jsx(n.code,{children:`onBeforeRequest`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerStreamOptions = {}`}),` — опциональные настройки `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, `,c.jsx(n.code,{children:`onBeforeRequest`}),`, `,c.jsx(n.code,{children:`onStart`}),` и `,c.jsx(n.code,{children:`onError`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — асинхронный генератор типизированных событий потока.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'Вычисли 12 * 14' }])) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`generatestream`,children:c.jsx(n.code,{children:`generateStream`})}),`
`,c.jsxs(n.p,{children:[`Выполняет потоковую генерацию через `,c.jsx(n.code,{children:`streamText()`}),` Vercel AI SDK по единому жизненному циклу потока, отдавая непустые текстовые фрагменты и сохраняя итоговые метаданные в `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — функция сборки `,c.jsx(n.code,{children:`ModelMessage[]`}),` после завершения `,c.jsx(n.code,{children:`onBeforeRequest`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerStreamOptions = {}`}),` — опциональные параметры потока и колбэки жизненного цикла.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — асинхронный генератор непустых текстовых чанков.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'Привет!' }])) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`airunnergenerateoptions`,children:`AiRunnerGenerateOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — опциональный системный prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: AiToolCallParams`}),` — опциональные параметры инструментов (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: OutputInterface<TOutput>`}),` — опциональная спецификация структурированного вывода Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены, объединяемый с `,c.jsx(n.code,{children:`config.options.abortSignal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError?: boolean`}),` — завершать ли процесс через `,c.jsx(n.code,{children:`process.exit(1)`}),` при неустранимой ошибке в Node.js.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — опциональный асинхронный хук перед вызовом `,c.jsx(n.code,{children:`generateText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`airunnerstreamoptions`,children:`AiRunnerStreamOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — опциональный системный prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: AiToolCallParams`}),` — опциональные параметры инструментов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — опциональный внешний сигнал отмены потока, объединяемый с `,c.jsx(n.code,{children:`config.options.abortSignal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — опциональный асинхронный хук перед запуском потока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onStart?: () => void`}),` — колбэк при старте `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onError?: (error: unknown) => void`}),` — колбэк, вызываемый один раз при ошибке потока (не вызывается при отмене пользователем).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};