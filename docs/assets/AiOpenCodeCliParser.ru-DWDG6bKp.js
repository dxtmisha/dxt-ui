import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiOpenCodeCliParser - Парсер вывода OpenCode CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiopencodecliparser`,children:`Класс AiOpenCodeCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiOpenCodeCliParser`}),` наследует `,c.jsx(n.code,{children:`AiCliParser`}),` и преобразует потоковые события NDJSON, возвращаемые OpenCode CLI (`,c.jsx(n.code,{children:`opencode run --format json`}),`), а также метрики токенов OpenCode в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(n.code,{children:`step_start`}),` (с непустым `,c.jsx(n.code,{children:`sessionID`}),`), `,c.jsx(n.code,{children:`text`}),` (`,c.jsx(n.code,{children:`part.text`}),`), `,c.jsx(n.code,{children:`step_finish`}),` (игнорируя промежуточные шаги `,c.jsx(n.code,{children:`'tool-calls'`}),`) и `,c.jsx(n.code,{children:`error`}),` в действия `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый откат при непотоковой генерации`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` агрегирует распознанные события NDJSON в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, сохраняя обычный текст, JSON-массивы и сторонние JSON-объекты при отсутствии событий OpenCode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` переводит счётчики `,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`reasoning`}),` и `,c.jsx(n.code,{children:`cache`}),` (`,c.jsx(n.code,{children:`read`}),` / `,c.jsx(n.code,{children:`write`}),`) в формат `,c.jsx(n.code,{children:`AiCliUsage`}),` с суммарными `,c.jsx(n.code,{children:`inputTokens.total`}),` и `,c.jsx(n.code,{children:`outputTokens.total`}),`, сохранением `,c.jsx(n.code,{children:`0`}),` и фильтрацией неконечных чисел.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — извлекает детали ошибки из `,c.jsx(n.code,{children:`error`}),` (строка), `,c.jsx(n.code,{children:`error.data.message`}),`, `,c.jsx(n.code,{children:`error.message`}),` или верхнеуровневого `,c.jsx(n.code,{children:`message`}),` и регистрирует пустые сбойные ответы в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'opencode-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(n.code,{children:`type`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой NDJSON `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии распознанных событий OpenCode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов OpenCode CLI в нормализованный объект `,c.jsx(n.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenCodeCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiopencodeclicacheusage`,children:`AiOpenCodeCliCacheUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read?: number`}),` — прочитанные кэшированные входные токены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write?: number`}),` — записанные кэшированные входные токены.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclitokens`,children:`AiOpenCodeCliTokens`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total?: number`}),` — общее количество токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: number`}),` — количество некэшированных входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: number`}),` — количество выходных текстовых токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning?: number`}),` — количество токенов рассуждений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: AiOpenCodeCliCacheUsage`}),` — счётчики чтения и записи кэша.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclierror`,children:`AiOpenCodeCliError`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — имя или класс ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — сообщение об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: { message?: string }`}),` — вложенные данные ошибки с детальным сообщением.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclipart`,children:`AiOpenCodeCliPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — уникальный идентификатор части.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionID?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messageID?: string`}),` — идентификатор сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип части (`,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'step-start'`}),`, `,c.jsx(n.code,{children:`'step-finish'`}),`, `,c.jsx(n.code,{children:`'tool'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — сгенерированный текст в частях `,c.jsx(n.code,{children:`text`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reason?: string`}),` — причина завершения шага (`,c.jsx(n.code,{children:`'stop'`}),`, `,c.jsx(n.code,{children:`'tool-calls'`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokens?: AiOpenCodeCliTokens`}),` — разбивка токенов в частях `,c.jsx(n.code,{children:`step-finish`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclistreamevent`,children:`AiOpenCodeCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'step_start'`}),`, `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'tool_use'`}),`, `,c.jsx(n.code,{children:`'step_finish'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timestamp?: number`}),` — временная метка Unix в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionID?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`part?: AiOpenCodeCliPart`}),` — данные части события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiOpenCodeCliError | string`}),` — объект или строка ошибки в событиях `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — сообщение об ошибке верхнего уровня.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};