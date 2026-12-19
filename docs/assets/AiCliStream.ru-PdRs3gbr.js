import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCliStream - Потоковый исполнитель NDJSON CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiclistream`,children:`Класс AiCliStream`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCliStream`}),` выполняет потоковые запросы к CLI (`,c.jsx(n.code,{children:`--output-format stream-json`}),`), декодирует инкрементальные UTF-8 чанки `,c.jsx(n.code,{children:`stdout`}),` и `,c.jsx(n.code,{children:`stderr`}),` в строки NDJSON, преобразует события `,c.jsx(n.code,{children:`AiCliStreamAction`}),` в `,c.jsx(n.code,{children:`ReadableStream<AiCliStreamPart>`}),` стандарта Vercel AI SDK v4 и корректно завершает дочерние процессы при отмене потребителем, прерывании, таймауте или ошибке парсера/процесса.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Протокол потока Vercel AI SDK v4`}),` — формирует упорядоченную последовательность `,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),` (пропуская пустой `,c.jsx(n.code,{children:`id`}),`), `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),` и `,c.jsx(n.code,{children:`finish`}),` (с `,c.jsx(n.code,{children:`usage`}),` и `,c.jsx(n.code,{children:`finishReason`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Буферизация строк и многобайтового UTF-8`}),` — использует потоковые декодеры `,c.jsx(n.code,{children:`TextDecoder('utf-8')`}),` для `,c.jsx(n.code,{children:`stdout`}),` и `,c.jsx(n.code,{children:`stderr`}),` вместе с построчной буферизацией, исключая повреждение многобайтовых символов и строк NDJSON на границах `,c.jsx(n.code,{children:`Buffer`}),`-чанков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устойчивость к обычному тексту, фолбэку и частичному выводу`}),` — обрабатывает нераспознанные не-JSON строки как текстовые фрагменты, использует `,c.jsx(n.code,{children:`result.response`}),` при отсутствии инкрементальных дельт и сохраняет уже отправленный текст при ошибке в итоговом `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция сбоев и очистка ресурсов без утечек`}),` — оборачивает вызовы `,c.jsx(n.code,{children:`parser.parseStreamLine()`}),` в перехват исключений, немедленно прерывает цикл разбора буфера при закрытии потока, идемпотентно освобождает таймеры/слушатели и ссылки на процесс, останавливает дочерний процесс (`,c.jsx(n.code,{children:`SIGTERM`}),`) и подавляет поздние события.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliStream(
  prompt: AiCliPrompt,
  processManager: AiCliProcess,
  parser: AiCliParser,
  descriptor: AiCliDescriptor
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: AiCliPrompt`}),` — сериализатор prompt для CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`processManager: AiCliProcess`}),` — менеджер жизненного цикла дочернего процесса CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parser: AiCliParser`}),` — парсер вывода конкретного CLI-провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`execute`,children:c.jsx(n.code,{children:`execute`})}),`
`,c.jsxs(n.p,{children:[`Выполняет потоковую генерацию через CLI `,c.jsx(n.code,{children:`--output-format stream-json`}),`, проверяет `,c.jsx(n.code,{children:`abortSignal`}),` до и после ленивой загрузки `,c.jsx(n.code,{children:`spawn`}),` и возвращает `,c.jsx(n.code,{children:`ReadableStream<AiCliStreamPart>`}),` в составе `,c.jsx(n.code,{children:`AiCliStreamResult`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolvedModelId: string`}),` — итоговый идентификатор модели для флага `,c.jsx(n.code,{children:`--model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — идентификатор модели для событий `,c.jsx(n.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callOptions: AiCliCallOptions`}),` — опции вызова Vercel AI SDK v4 (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`abortSignal`}),` и др.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiCliStreamResult>`}),` — объект потока `,c.jsx(n.code,{children:`{ stream }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiclistreamresult`,children:`AiCliStreamResult`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stream: ReadableStream<AiCliStreamPart>`}),` — веб-поток, испускающий нормализованные события Vercel AI SDK v4.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Объединение типов событий потока `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK v4, возвращаемых методом `,c.jsx(n.code,{children:`doStream()`}),` (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, `,c.jsx(n.code,{children:`finish`}),` и сопутствующие события).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclistreamstate`,children:`AiCliStreamState`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — активный контроллер веб-потока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — идентификатор модели для событий `,c.jsx(n.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textBlockId: string`}),` — идентификатор текстового блока (`,c.jsx(n.code,{children:`'text-0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lineBuffer: string`}),` — буфер незавершённой строки NDJSON до переноса строки или закрытия процесса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText: string`}),` — накопленный UTF-8 вывод `,c.jsx(n.code,{children:`stderr`}),` для формирования ошибок ненулевого кода выхода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textStarted: boolean`}),` — признак отправки `,c.jsx(n.code,{children:`text-start`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEmittedText: boolean`}),` — признак отправки хотя бы одного непустого текстового фрагмента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closed: boolean`}),` — признак закрытия, отмены или завершения потока с ошибкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutDecoder?: TextDecoder`}),` — потоковый декодер UTF-8 для чанков `,c.jsx(n.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrDecoder?: TextDecoder`}),` — потоковый декодер UTF-8 для чанков `,c.jsx(n.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishStatus?: string`}),` — сырой статус завершения из события `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCliUsage`}),` — нормализованные метрики токенов из события `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeProcess?: ChildProcess`}),` — ссылка на активный дочерний процесс (очищается при завершении).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeCleanup?: () => void`}),` — функция очистки обработчиков отмены и таймеров таймаута (очищается при завершении).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};