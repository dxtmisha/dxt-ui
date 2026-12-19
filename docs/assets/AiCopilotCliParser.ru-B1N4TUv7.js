import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCopilotCliParser - Парсер вывода GitHub Copilot CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicopilotcliparser`,children:`Класс AiCopilotCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCopilotCliParser`}),` наследует `,c.jsx(n.code,{children:`AiCliParser`}),` и преобразует потоковые события NDJSON, возвращаемые GitHub Copilot CLI (`,c.jsx(n.code,{children:`copilot -p ... --output-format json`}),`), а также метрики токенов Copilot в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация потока NDJSON без дублирования`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` преобразует `,c.jsx(n.code,{children:`session.start`}),` (с непустым `,c.jsx(n.code,{children:`sessionId`}),`), инкрементальные `,c.jsx(n.code,{children:`assistant.message_delta`}),` (`,c.jsx(n.code,{children:`text-delta`}),`), финальный запасной текст `,c.jsx(n.code,{children:`assistant.message`}),` (`,c.jsx(n.code,{children:`result.response`}),`), `,c.jsx(n.code,{children:`session.error`}),`, `,c.jsx(n.code,{children:`session.task_complete`}),`, `,c.jsx(n.code,{children:`session.shutdown`}),` и `,c.jsx(n.code,{children:`result`}),` в действия `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Однопроходная агрегация генерации`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` парсит каждую строку NDJSON ровно один раз через `,c.jsx(n.code,{children:`parseStreamEvent()`}),` и `,c.jsx(n.code,{children:`parseEventAction()`}),`, отдаёт приоритет непустым `,c.jsx(n.code,{children:`assistant.message_delta`}),`, откатывается к `,c.jsx(n.code,{children:`assistant.message`}),` при отсутствии непустых дельт и сохраняет обычный текст при отсутствии событий Copilot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` поддерживает форматы camelCase (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`, `,c.jsx(n.code,{children:`cacheReadTokens`}),`, `,c.jsx(n.code,{children:`cacheWriteTokens`}),`) и snake_case (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`), сохраняет нулевые значения `,c.jsx(n.code,{children:`0`}),` и отфильтровывает неконечные числа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — преобразует `,c.jsx(n.code,{children:`session.error`}),` и ненулевой `,c.jsx(n.code,{children:`result.exitCode`}),` в ошибки результата, сохраняет статус `,c.jsx(n.code,{children:`'error'`}),` при последующем `,c.jsx(n.code,{children:`session.shutdown`}),` и регистрирует пустые сбойные ответы в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'copilot-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(n.code,{children:`type`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой NDJSON `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии распознанных событий Copilot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов Copilot CLI в нормализованный объект `,c.jsx(n.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCopilotCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aicopilotcliusage`,children:`AiCopilotCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens?: number`}),` — количество входных токенов (вариант `,c.jsx(n.code,{children:`inputTokens`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens?: number`}),` — количество выходных токенов (вариант `,c.jsx(n.code,{children:`outputTokens`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheReadTokens?: number`}),` — количество кэшированных прочитанных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheWriteTokens?: number`}),` — количество кэшированных записанных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — количество входных токенов (вариант `,c.jsx(n.code,{children:`input_tokens`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — количество выходных токенов (вариант `,c.jsx(n.code,{children:`output_tokens`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicopilotclieventdata`,children:`AiCopilotCliEventData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId?: string`}),` — идентификатор сессии в событиях `,c.jsx(n.code,{children:`session.start`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedModel?: string`}),` — идентификатор выбранной модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: string`}),` — полный текст ответа в событиях `,c.jsx(n.code,{children:`assistant.message`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deltaContent?: string`}),` — инкрементальный фрагмент текста в событиях `,c.jsx(n.code,{children:`assistant.message_delta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — сообщение об ошибке в событиях `,c.jsx(n.code,{children:`session.error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`summary?: string`}),` — итоговый текст в событиях `,c.jsx(n.code,{children:`session.task_complete`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicopilotclistreamevent`,children:`AiCopilotCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — уникальный идентификатор события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'session.start'`}),`, `,c.jsx(n.code,{children:`'assistant.message'`}),`, `,c.jsx(n.code,{children:`'assistant.message_delta'`}),`, `,c.jsx(n.code,{children:`'session.task_complete'`}),`, `,c.jsx(n.code,{children:`'session.shutdown'`}),`, `,c.jsx(n.code,{children:`'session.error'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timestamp?: string`}),` — временная метка ISO-8601.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: AiCopilotCliEventData`}),` — полезная нагрузка конкретного события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitCode?: number`}),` — код завершения процесса в событиях `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCopilotCliUsage`}),` — метрики токенов в событиях `,c.jsx(n.code,{children:`result`}),`, `,c.jsx(n.code,{children:`session.task_complete`}),` или `,c.jsx(n.code,{children:`session.shutdown`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};