import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCliStream - Потоковый исполнитель NDJSON CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiclistream`,children:`Класс AiCliStream`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCliStream`}),` выполняет потоковые запросы к CLI (`,c.jsx(t.code,{children:`--output-format stream-json`}),`), декодирует инкрементальные UTF-8 чанки `,c.jsx(t.code,{children:`stdout`}),` и `,c.jsx(t.code,{children:`stderr`}),` в строки NDJSON, преобразует события `,c.jsx(t.code,{children:`AiCliStreamAction`}),` в `,c.jsx(t.code,{children:`ReadableStream<AiCliStreamPart>`}),` стандарта Vercel AI SDK v4 и корректно завершает дочерние процессы при отмене потребителем, прерывании, таймауте или ошибке парсера/процесса.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Протокол потока Vercel AI SDK v4`}),` — формирует упорядоченную последовательность `,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),` (пропуская пустой `,c.jsx(t.code,{children:`id`}),`), `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),` и `,c.jsx(t.code,{children:`finish`}),` (с `,c.jsx(t.code,{children:`usage`}),` и `,c.jsx(t.code,{children:`finishReason`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Буферизация строк и многобайтового UTF-8`}),` — использует потоковые декодеры `,c.jsx(t.code,{children:`TextDecoder('utf-8')`}),` для `,c.jsx(t.code,{children:`stdout`}),` и `,c.jsx(t.code,{children:`stderr`}),` вместе с построчной буферизацией, исключая повреждение многобайтовых символов и строк NDJSON на границах `,c.jsx(t.code,{children:`Buffer`}),`-чанков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Устойчивость к обычному тексту, фолбэку и частичному выводу`}),` — обрабатывает нераспознанные не-JSON строки как текстовые фрагменты, использует `,c.jsx(t.code,{children:`result.response`}),` при отсутствии инкрементальных дельт и сохраняет уже отправленный текст при ошибке в итоговом `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция сбоев и очистка ресурсов без утечек`}),` — оборачивает вызовы `,c.jsx(t.code,{children:`parser.parseStreamLine()`}),` в перехват исключений, немедленно прерывает цикл разбора буфера при закрытии потока, идемпотентно освобождает таймеры/слушатели и ссылки на процесс, останавливает дочерний процесс (`,c.jsx(t.code,{children:`SIGTERM`}),`) и подавляет поздние события.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliStream(
  prompt: AiCliPrompt,
  processManager: AiCliProcess,
  parser: AiCliParser,
  descriptor: AiCliDescriptor
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: AiCliPrompt`}),` — сериализатор prompt для CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`processManager: AiCliProcess`}),` — менеджер жизненного цикла дочернего процесса CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parser: AiCliParser`}),` — парсер вывода конкретного CLI-провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`execute`,children:c.jsx(t.code,{children:`execute`})}),`
`,c.jsxs(t.p,{children:[`Выполняет потоковую генерацию через CLI `,c.jsx(t.code,{children:`--output-format stream-json`}),`, проверяет `,c.jsx(t.code,{children:`abortSignal`}),` до и после ленивой загрузки `,c.jsx(t.code,{children:`spawn`}),` и возвращает `,c.jsx(t.code,{children:`ReadableStream<AiCliStreamPart>`}),` в составе `,c.jsx(t.code,{children:`AiCliStreamResult`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolvedModelId: string`}),` — итоговый идентификатор модели для флага `,c.jsx(t.code,{children:`--model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — идентификатор модели для событий `,c.jsx(t.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callOptions: AiCliCallOptions`}),` — опции вызова Vercel AI SDK v4 (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`abortSignal`}),` и др.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiCliStreamResult>`}),` — объект потока `,c.jsx(t.code,{children:`{ stream }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  AiAntigravityCliConfig,
  AiAntigravityCliParser,
  AiCliProcess,
  AiCliPrompt,
  AiCliStream
} from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig()
const streamer = new AiCliStream(
  new AiCliPrompt(),
  new AiCliProcess(config),
  new AiAntigravityCliParser(),
  AI_ANTIGRAVITY_CLI_DESCRIPTOR
)

const { stream } = await streamer.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Потоково опиши архитектуру' }] }]
})
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiclistreamresult`,children:`AiCliStreamResult`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stream: ReadableStream<AiCliStreamPart>`}),` — веб-поток, испускающий нормализованные события Vercel AI SDK v4.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Объединение типов событий потока `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK v4, возвращаемых методом `,c.jsx(t.code,{children:`doStream()`}),` (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`finish`}),` и сопутствующие события).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclistreamstate`,children:`AiCliStreamState`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — активный контроллер веб-потока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — идентификатор модели для событий `,c.jsx(t.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textBlockId: string`}),` — идентификатор текстового блока (`,c.jsx(t.code,{children:`'text-0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lineBuffer: string`}),` — буфер незавершённой строки NDJSON до переноса строки или закрытия процесса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText: string`}),` — накопленный UTF-8 вывод `,c.jsx(t.code,{children:`stderr`}),` для формирования ошибок ненулевого кода выхода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textStarted: boolean`}),` — признак отправки `,c.jsx(t.code,{children:`text-start`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEmittedText: boolean`}),` — признак отправки хотя бы одного непустого текстового фрагмента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closed: boolean`}),` — признак закрытия, отмены или завершения потока с ошибкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutDecoder?: TextDecoder`}),` — потоковый декодер UTF-8 для чанков `,c.jsx(t.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrDecoder?: TextDecoder`}),` — потоковый декодер UTF-8 для чанков `,c.jsx(t.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishStatus?: string`}),` — сырой статус завершения из события `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCliUsage`}),` — нормализованные метрики токенов из события `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeProcess?: ChildProcess`}),` — ссылка на активный дочерний процесс (очищается при завершении).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeCleanup?: () => void`}),` — функция очистки обработчиков отмены и таймеров таймаута (очищается при завершении).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};