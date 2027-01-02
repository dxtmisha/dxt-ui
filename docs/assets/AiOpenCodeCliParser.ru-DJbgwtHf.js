import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiOpenCodeCliParser - Парсер вывода OpenCode CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiopencodecliparser`,children:`Класс AiOpenCodeCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),` наследует `,c.jsx(t.code,{children:`AiCliParser`}),` и преобразует потоковые события NDJSON, возвращаемые OpenCode CLI (`,c.jsx(t.code,{children:`opencode run --format json`}),`), а также метрики токенов OpenCode в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(t.code,{children:`step_start`}),` (с непустым `,c.jsx(t.code,{children:`sessionID`}),`), `,c.jsx(t.code,{children:`text`}),` (`,c.jsx(t.code,{children:`part.text`}),`), `,c.jsx(t.code,{children:`step_finish`}),` (игнорируя промежуточные шаги `,c.jsx(t.code,{children:`'tool-calls'`}),`) и `,c.jsx(t.code,{children:`error`}),` в действия `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый откат при непотоковой генерации`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` агрегирует распознанные события NDJSON в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, сохраняя обычный текст, JSON-массивы и сторонние JSON-объекты при отсутствии событий OpenCode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` переводит счётчики `,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`reasoning`}),` и `,c.jsx(t.code,{children:`cache`}),` (`,c.jsx(t.code,{children:`read`}),` / `,c.jsx(t.code,{children:`write`}),`) в формат `,c.jsx(t.code,{children:`AiCliUsage`}),` с суммарными `,c.jsx(t.code,{children:`inputTokens.total`}),` и `,c.jsx(t.code,{children:`outputTokens.total`}),`, сохранением `,c.jsx(t.code,{children:`0`}),` и фильтрацией неконечных чисел.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — извлекает детали ошибки из `,c.jsx(t.code,{children:`error`}),` (строка), `,c.jsx(t.code,{children:`error.data.message`}),`, `,c.jsx(t.code,{children:`error.message`}),` или верхнеуровневого `,c.jsx(t.code,{children:`message`}),` и регистрирует пустые сбойные ответы в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'opencode-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(t.code,{children:`type`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой NDJSON `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии распознанных событий OpenCode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов OpenCode CLI в нормализованный объект `,c.jsx(t.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiOpenCodeCliParser } from '@dxtmisha/ai'

const parser = new AiOpenCodeCliParser()

const stdout = [
  JSON.stringify({ type: 'step_start', sessionID: 'ses_123' }),
  JSON.stringify({
    type: 'text',
    sessionID: 'ses_123',
    part: { type: 'text', text: 'Готово.' }
  }),
  JSON.stringify({
    type: 'step_finish',
    sessionID: 'ses_123',
    part: {
      reason: 'stop',
      tokens: { input: 200, output: 50, reasoning: 10, cache: { read: 100, write: 20 } }
    }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'openai/gpt-4o-mini')

const action = parser.parseStreamLine('{"type":"step_start","sessionID":"ses_123"}')
// { type: 'metadata', id: 'ses_123' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiopencodeclicacheusage`,children:`AiOpenCodeCliCacheUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read?: number`}),` — прочитанные кэшированные входные токены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write?: number`}),` — записанные кэшированные входные токены.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclitokens`,children:`AiOpenCodeCliTokens`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total?: number`}),` — общее количество токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: number`}),` — количество некэшированных входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: number`}),` — количество выходных текстовых токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning?: number`}),` — количество токенов рассуждений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache?: AiOpenCodeCliCacheUsage`}),` — счётчики чтения и записи кэша.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclierror`,children:`AiOpenCodeCliError`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — имя или класс ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — сообщение об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: { message?: string }`}),` — вложенные данные ошибки с детальным сообщением.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclipart`,children:`AiOpenCodeCliPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — уникальный идентификатор части.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionID?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messageID?: string`}),` — идентификатор сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип части (`,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'step-start'`}),`, `,c.jsx(t.code,{children:`'step-finish'`}),`, `,c.jsx(t.code,{children:`'tool'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — сгенерированный текст в частях `,c.jsx(t.code,{children:`text`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reason?: string`}),` — причина завершения шага (`,c.jsx(t.code,{children:`'stop'`}),`, `,c.jsx(t.code,{children:`'tool-calls'`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokens?: AiOpenCodeCliTokens`}),` — разбивка токенов в частях `,c.jsx(t.code,{children:`step-finish`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclistreamevent`,children:`AiOpenCodeCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'step_start'`}),`, `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'tool_use'`}),`, `,c.jsx(t.code,{children:`'step_finish'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timestamp?: number`}),` — временная метка Unix в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionID?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`part?: AiOpenCodeCliPart`}),` — данные части события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiOpenCodeCliError | string`}),` — объект или строка ошибки в событиях `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — сообщение об ошибке верхнего уровня.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};