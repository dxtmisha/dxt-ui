import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiAntigravityCliParser - Парсер вывода Antigravity CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiantigravitycliparser`,children:`Класс AiAntigravityCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiAntigravityCliParser`}),` наследует `,c.jsx(n.code,{children:`AiCliParser`}),` и преобразует JSON-конверты результата (`,c.jsx(n.code,{children:`agy --output-format json`}),`), потоковые строки NDJSON (`,c.jsx(n.code,{children:`agy --output-format stream-json`}),`) и метрики токенов Antigravity в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Различение конверта CLI и пользовательского JSON`}),` — проверяет собственные свойства и типы значений (`,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`conversation_id`}),`, `,c.jsx(n.code,{children:`usage`}),`), отделяя конверты результата от обычного текста, JSON-массивов и произвольного пользовательского JSON без потери данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(n.code,{children:`init`}),` (с непустым `,c.jsx(n.code,{children:`conversation_id`}),`), `,c.jsx(n.code,{children:`step_update`}),` (`,c.jsx(n.code,{children:`agent_response`}),`) и `,c.jsx(n.code,{children:`result`}),` в `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` переводит `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`, `,c.jsx(n.code,{children:`thinking_tokens`}),` и `,c.jsx(n.code,{children:`cache_read_tokens`}),` в формат `,c.jsx(n.code,{children:`AiCliUsage`}),` (с разделением `,c.jsx(n.code,{children:`text`}),` и `,c.jsx(n.code,{children:`reasoning`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — регистрирует не-`,c.jsx(n.code,{children:`SUCCESS`}),` пустые статусы в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'antigravity-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии строкового поля `,c.jsx(n.code,{children:`event`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов в нормализованный объект `,c.jsx(n.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiAntigravityCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiantigravitycliusage`,children:`AiAntigravityCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — количество входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thinking_tokens?: number`}),` — количество токенов рассуждения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_tokens?: number`}),` — количество токенов, прочитанных из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total_tokens?: number`}),` — общее количество токенов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiantigravitycliresultpayload`,children:`AiAntigravityCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conversation_id?: string`}),` — идентификатор диалога сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: string`}),` — статус выполнения CLI (например, `,c.jsx(n.code,{children:`'SUCCESS'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — сгенерированный текст ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiAntigravityCliUsage`}),` — сырые метрики токенов CLI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiantigravityclistreamevent`,children:`AiAntigravityCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: string`}),` — тип события (`,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'step_update'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conversation_id?: string`}),` — идентификатор диалога сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step_update?: { step_type?: string; text_delta?: string }`}),` — данные пошагового обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: AiAntigravityCliResultPayload`}),` — итоговые данные результата.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};