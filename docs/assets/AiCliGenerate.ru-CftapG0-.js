import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCliGenerate - Непотоковый исполнитель CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicligenerate`,children:`Класс AiCliGenerate`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCliGenerate`}),` выполняет непотоковые запросы генерации через CLI (`,c.jsx(n.code,{children:`--output-format json`}),`), потоково декодирует многобайтовый UTF-8 в буферах `,c.jsx(n.code,{children:`stdout`}),`/`,c.jsx(n.code,{children:`stderr`}),`, контролирует жизненный цикл отмены и таймаутов и делегирует финальный парсинг ответа реализации `,c.jsx(n.code,{children:`AiCliParser`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Потоковое декодирование UTF-8`}),` — использует `,c.jsx(n.code,{children:`TextDecoder('utf-8')`}),` с `,c.jsx(n.code,{children:`{ stream: true }`}),` для чанков `,c.jsx(n.code,{children:`Buffer`}),`, `,c.jsx(n.code,{children:`Uint8Array`}),` и `,c.jsx(n.code,{children:`string`}),` с финальным сбросом при `,c.jsx(n.code,{children:`close`}),`, предотвращая повреждение многобайтовых символов (кириллицы, вьетнамской диакритики, CJK, эмодзи) на границах фрагментов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от отмены до запуска`}),` — проверяет `,c.jsx(n.code,{children:`abortSignal`}),` до и после `,c.jsx(n.code,{children:`processManager.ensureSpawn()`}),`, исключая запуск дочернего процесса для уже отменённого запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идемпотентное завершение и изоляция вызовов`}),` — создаёт изолированное состояние `,c.jsx(n.code,{children:`AiCliGenerateState`}),` на каждый вызов, освобождает обработчики отмены/таймаута при завершении (`,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`abort`}),`, `,c.jsx(n.code,{children:`timeout`}),`), подавляет поздние события и защищает от необработанных событий `,c.jsx(n.code,{children:`'error'`}),` при синхронном завершении запуска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Делегированная телеметрия ошибок`}),` — маршрутизирует ошибки `,c.jsx(n.code,{children:`aborted`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`processError`}),` и `,c.jsx(n.code,{children:`exit`}),` через `,c.jsx(n.code,{children:`AiCliProcess`}),`, а ошибки статуса — через `,c.jsx(n.code,{children:`AiCliParser`}),` в `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliGenerate(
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
`,c.jsxs(n.p,{children:[`Выполняет непотоковую генерацию через CLI `,c.jsx(n.code,{children:`--output-format json`}),` и возвращает стандартизированный `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` формата Vercel AI SDK v4.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolvedModelId: string`}),` — итоговый идентификатор модели для флага `,c.jsx(n.code,{children:`--model`}),` (пустая строка использует модель CLI по умолчанию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — идентификатор модели для метаданных ответа (например, `,c.jsx(n.code,{children:`'default'`}),` при вызове через `,c.jsx(n.code,{children:`AiCli.createModel()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callOptions: AiCliCallOptions`}),` — опции вызова Vercel AI SDK v4 (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`abortSignal`}),` и др.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiCliGenerateResult>`}),` — распарсенный результат генерации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aicligeneratestate`,children:`AiCliGenerateState`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — идентификатор модели для метаданных ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutText: string`}),` — собранный вывод `,c.jsx(n.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText: string`}),` — собранный вывод `,c.jsx(n.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`settled: boolean`}),` — признак того, что промис генерации уже завершён.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolve: (value: AiCliGenerateResult) => void`}),` — колбэк успешного завершения промиса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reject: (reason: Error) => void`}),` — колбэк отклонения промиса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutDecoder?: TextDecoder`}),` — потоковый UTF-8 декодер для чанков `,c.jsx(n.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrDecoder?: TextDecoder`}),` — потоковый UTF-8 декодер для чанков `,c.jsx(n.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup?: () => void`}),` — функция очистки обработчиков отмены и таймеров таймаута.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};