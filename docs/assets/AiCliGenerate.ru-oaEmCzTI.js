import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCliGenerate - Непотоковый исполнитель CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicligenerate`,children:`Класс AiCliGenerate`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCliGenerate`}),` выполняет непотоковые запросы генерации через CLI (`,c.jsx(t.code,{children:`--output-format json`}),`), потоково декодирует многобайтовый UTF-8 в буферах `,c.jsx(t.code,{children:`stdout`}),`/`,c.jsx(t.code,{children:`stderr`}),`, контролирует жизненный цикл отмены и таймаутов и делегирует финальный парсинг ответа реализации `,c.jsx(t.code,{children:`AiCliParser`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Потоковое декодирование UTF-8`}),` — использует `,c.jsx(t.code,{children:`TextDecoder('utf-8')`}),` с `,c.jsx(t.code,{children:`{ stream: true }`}),` для чанков `,c.jsx(t.code,{children:`Buffer`}),`, `,c.jsx(t.code,{children:`Uint8Array`}),` и `,c.jsx(t.code,{children:`string`}),` с финальным сбросом при `,c.jsx(t.code,{children:`close`}),`, предотвращая повреждение многобайтовых символов (кириллицы, вьетнамской диакритики, CJK, эмодзи) на границах фрагментов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от отмены до запуска`}),` — проверяет `,c.jsx(t.code,{children:`abortSignal`}),` до и после `,c.jsx(t.code,{children:`processManager.ensureSpawn()`}),`, исключая запуск дочернего процесса для уже отменённого запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идемпотентное завершение и изоляция вызовов`}),` — создаёт изолированное состояние `,c.jsx(t.code,{children:`AiCliGenerateState`}),` на каждый вызов, освобождает обработчики отмены/таймаута при завершении (`,c.jsx(t.code,{children:`close`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`abort`}),`, `,c.jsx(t.code,{children:`timeout`}),`), подавляет поздние события и защищает от необработанных событий `,c.jsx(t.code,{children:`'error'`}),` при синхронном завершении запуска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Делегированная телеметрия ошибок`}),` — маршрутизирует ошибки `,c.jsx(t.code,{children:`aborted`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`processError`}),` и `,c.jsx(t.code,{children:`exit`}),` через `,c.jsx(t.code,{children:`AiCliProcess`}),`, а ошибки статуса — через `,c.jsx(t.code,{children:`AiCliParser`}),` в `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliGenerate(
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
`,c.jsxs(t.p,{children:[`Выполняет непотоковую генерацию через CLI `,c.jsx(t.code,{children:`--output-format json`}),` и возвращает стандартизированный `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` формата Vercel AI SDK v4.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolvedModelId: string`}),` — итоговый идентификатор модели для флага `,c.jsx(t.code,{children:`--model`}),` (пустая строка использует модель CLI по умолчанию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — идентификатор модели для метаданных ответа (например, `,c.jsx(t.code,{children:`'default'`}),` при вызове через `,c.jsx(t.code,{children:`AiCli.createModel()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callOptions: AiCliCallOptions`}),` — опции вызова Vercel AI SDK v4 (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`abortSignal`}),` и др.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiCliGenerateResult>`}),` — распарсенный результат генерации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  AiAntigravityCliConfig,
  AiAntigravityCliParser,
  AiCliGenerate,
  AiCliProcess,
  AiCliPrompt
} from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig()
const generator = new AiCliGenerate(
  new AiCliPrompt(),
  new AiCliProcess(config),
  new AiAntigravityCliParser(),
  AI_ANTIGRAVITY_CLI_DESCRIPTOR
)

const result = await generator.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Объясни асинхронные итераторы' }] }]
})
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aicligeneratestate`,children:`AiCliGenerateState`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — идентификатор модели для метаданных ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutText: string`}),` — собранный вывод `,c.jsx(t.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText: string`}),` — собранный вывод `,c.jsx(t.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`settled: boolean`}),` — признак того, что промис генерации уже завершён.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolve: (value: AiCliGenerateResult) => void`}),` — колбэк успешного завершения промиса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reject: (reason: Error) => void`}),` — колбэк отклонения промиса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutDecoder?: TextDecoder`}),` — потоковый UTF-8 декодер для чанков `,c.jsx(t.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrDecoder?: TextDecoder`}),` — потоковый UTF-8 декодер для чанков `,c.jsx(t.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup?: () => void`}),` — функция очистки обработчиков отмены и таймеров таймаута.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};