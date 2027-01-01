import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiAntigravityCliParser - Парсер вывода Antigravity CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiantigravitycliparser`,children:`Класс AiAntigravityCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiAntigravityCliParser`}),` наследует `,c.jsx(t.code,{children:`AiCliParser`}),` и преобразует JSON-конверты результата (`,c.jsx(t.code,{children:`agy --output-format json`}),`), потоковые строки NDJSON (`,c.jsx(t.code,{children:`agy --output-format stream-json`}),`) и метрики токенов Antigravity в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Различение конверта CLI и пользовательского JSON`}),` — проверяет собственные свойства и типы значений (`,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`conversation_id`}),`, `,c.jsx(t.code,{children:`usage`}),`), отделяя конверты результата от обычного текста, JSON-массивов и произвольного пользовательского JSON без потери данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(t.code,{children:`init`}),` (с непустым `,c.jsx(t.code,{children:`conversation_id`}),`), `,c.jsx(t.code,{children:`step_update`}),` (`,c.jsx(t.code,{children:`agent_response`}),`) и `,c.jsx(t.code,{children:`result`}),` в `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` переводит `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`, `,c.jsx(t.code,{children:`thinking_tokens`}),` и `,c.jsx(t.code,{children:`cache_read_tokens`}),` в формат `,c.jsx(t.code,{children:`AiCliUsage`}),` (с разделением `,c.jsx(t.code,{children:`text`}),` и `,c.jsx(t.code,{children:`reasoning`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — регистрирует не-`,c.jsx(t.code,{children:`SUCCESS`}),` пустые статусы в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'antigravity-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии строкового поля `,c.jsx(t.code,{children:`event`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов в нормализованный объект `,c.jsx(t.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiAntigravityCliParser } from '@dxtmisha/ai'

const parser = new AiAntigravityCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    conversation_id: 'conv-1',
    status: 'SUCCESS',
    response: 'Готово.',
    usage: { input_tokens: 20, output_tokens: 5, thinking_tokens: 2 }
  }),
  'gemini-4-hydrogen'
)

const action = parser.parseStreamLine('{"event":"init","conversation_id":"conv-1"}')
// { type: 'metadata', id: 'conv-1' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiantigravitycliusage`,children:`AiAntigravityCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — количество входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thinking_tokens?: number`}),` — количество токенов рассуждения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_tokens?: number`}),` — количество токенов, прочитанных из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total_tokens?: number`}),` — общее количество токенов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiantigravitycliresultpayload`,children:`AiAntigravityCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conversation_id?: string`}),` — идентификатор диалога сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: string`}),` — статус выполнения CLI (например, `,c.jsx(t.code,{children:`'SUCCESS'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — сгенерированный текст ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiAntigravityCliUsage`}),` — сырые метрики токенов CLI.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiantigravityclistreamevent`,children:`AiAntigravityCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: string`}),` — тип события (`,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'step_update'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conversation_id?: string`}),` — идентификатор диалога сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step_update?: { step_type?: string; text_delta?: string }`}),` — данные пошагового обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: AiAntigravityCliResultPayload`}),` — итоговые данные результата.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};