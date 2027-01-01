import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCopilotCliParser - Парсер вывода GitHub Copilot CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicopilotcliparser`,children:`Класс AiCopilotCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCopilotCliParser`}),` наследует `,c.jsx(t.code,{children:`AiCliParser`}),` и преобразует потоковые события NDJSON, возвращаемые GitHub Copilot CLI (`,c.jsx(t.code,{children:`copilot -p ... --output-format json`}),`), а также метрики токенов Copilot в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация потока NDJSON без дублирования`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` преобразует `,c.jsx(t.code,{children:`session.start`}),` (с непустым `,c.jsx(t.code,{children:`sessionId`}),`), инкрементальные `,c.jsx(t.code,{children:`assistant.message_delta`}),` (`,c.jsx(t.code,{children:`text-delta`}),`), финальный запасной текст `,c.jsx(t.code,{children:`assistant.message`}),` (`,c.jsx(t.code,{children:`result.response`}),`), `,c.jsx(t.code,{children:`session.error`}),`, `,c.jsx(t.code,{children:`session.task_complete`}),`, `,c.jsx(t.code,{children:`session.shutdown`}),` и `,c.jsx(t.code,{children:`result`}),` в действия `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Однопроходная агрегация генерации`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` парсит каждую строку NDJSON ровно один раз через `,c.jsx(t.code,{children:`parseStreamEvent()`}),` и `,c.jsx(t.code,{children:`parseEventAction()`}),`, отдаёт приоритет непустым `,c.jsx(t.code,{children:`assistant.message_delta`}),`, откатывается к `,c.jsx(t.code,{children:`assistant.message`}),` при отсутствии непустых дельт и сохраняет обычный текст при отсутствии событий Copilot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` поддерживает форматы camelCase (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`, `,c.jsx(t.code,{children:`cacheReadTokens`}),`, `,c.jsx(t.code,{children:`cacheWriteTokens`}),`) и snake_case (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`), сохраняет нулевые значения `,c.jsx(t.code,{children:`0`}),` и отфильтровывает неконечные числа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — преобразует `,c.jsx(t.code,{children:`session.error`}),` и ненулевой `,c.jsx(t.code,{children:`result.exitCode`}),` в ошибки результата, сохраняет статус `,c.jsx(t.code,{children:`'error'`}),` при последующем `,c.jsx(t.code,{children:`session.shutdown`}),` и регистрирует пустые сбойные ответы в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'copilot-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(t.code,{children:`type`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой NDJSON `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии распознанных событий Copilot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов Copilot CLI в нормализованный объект `,c.jsx(t.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCopilotCliParser } from '@dxtmisha/ai'

const parser = new AiCopilotCliParser()

const stdout = [
  JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-sess-1' } }),
  JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Привет, ' } }),
  JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Copilot' } }),
  JSON.stringify({ type: 'assistant.message', data: { content: 'Привет, Copilot' } }),
  JSON.stringify({
    type: 'result',
    exitCode: 0,
    usage: { inputTokens: 120, cacheReadTokens: 40, outputTokens: 35 }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'gpt-5')

const action = parser.parseStreamLine('{"type":"assistant.message","data":{"content":"Привет, Copilot"}}')
// { type: 'result', response: 'Привет, Copilot' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aicopilotcliusage`,children:`AiCopilotCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens?: number`}),` — количество входных токенов (вариант `,c.jsx(t.code,{children:`inputTokens`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens?: number`}),` — количество выходных токенов (вариант `,c.jsx(t.code,{children:`outputTokens`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheReadTokens?: number`}),` — количество кэшированных прочитанных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheWriteTokens?: number`}),` — количество кэшированных записанных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — количество входных токенов (вариант `,c.jsx(t.code,{children:`input_tokens`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — количество выходных токенов (вариант `,c.jsx(t.code,{children:`output_tokens`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicopilotclieventdata`,children:`AiCopilotCliEventData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId?: string`}),` — идентификатор сессии в событиях `,c.jsx(t.code,{children:`session.start`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedModel?: string`}),` — идентификатор выбранной модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: string`}),` — полный текст ответа в событиях `,c.jsx(t.code,{children:`assistant.message`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deltaContent?: string`}),` — инкрементальный фрагмент текста в событиях `,c.jsx(t.code,{children:`assistant.message_delta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — сообщение об ошибке в событиях `,c.jsx(t.code,{children:`session.error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`summary?: string`}),` — итоговый текст в событиях `,c.jsx(t.code,{children:`session.task_complete`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicopilotclistreamevent`,children:`AiCopilotCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — уникальный идентификатор события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'session.start'`}),`, `,c.jsx(t.code,{children:`'assistant.message'`}),`, `,c.jsx(t.code,{children:`'assistant.message_delta'`}),`, `,c.jsx(t.code,{children:`'session.task_complete'`}),`, `,c.jsx(t.code,{children:`'session.shutdown'`}),`, `,c.jsx(t.code,{children:`'session.error'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timestamp?: string`}),` — временная метка ISO-8601.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: AiCopilotCliEventData`}),` — полезная нагрузка конкретного события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitCode?: number`}),` — код завершения процесса в событиях `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCopilotCliUsage`}),` — метрики токенов в событиях `,c.jsx(t.code,{children:`result`}),`, `,c.jsx(t.code,{children:`session.task_complete`}),` или `,c.jsx(t.code,{children:`session.shutdown`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};