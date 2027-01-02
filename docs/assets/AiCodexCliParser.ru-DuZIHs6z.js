import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCodexCliParser - Парсер вывода OpenAI Codex CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicodexcliparser`,children:`Класс AiCodexCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCodexCliParser`}),` наследует `,c.jsx(t.code,{children:`AiCliParser`}),` и преобразует потоковые события NDJSON, возвращаемые OpenAI Codex CLI (`,c.jsx(t.code,{children:`codex exec --json`}),`), а также метрики токенов Codex в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(t.code,{children:`thread.started`}),` (с непустым `,c.jsx(t.code,{children:`thread_id`}),`), `,c.jsx(t.code,{children:`item.completed`}),` (`,c.jsx(t.code,{children:`agent_message`}),`), `,c.jsx(t.code,{children:`turn.completed`}),`, `,c.jsx(t.code,{children:`turn.failed`}),` и верхнеуровневые `,c.jsx(t.code,{children:`error`}),` в действия `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый откат при непотоковой генерации`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` агрегирует распознанные события NDJSON в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, сохраняя обычный текст, JSON-массивы и сторонние JSON-объекты при отсутствии событий Codex.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` переводит `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cached_input_tokens`}),` и `,c.jsx(t.code,{children:`output_tokens`}),` в формат `,c.jsx(t.code,{children:`AiCliUsage`}),` (с ограничением `,c.jsx(t.code,{children:`noCache`}),` снизу нулём, сохранением `,c.jsx(t.code,{children:`0`}),` и фильтрацией неконечных чисел).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — преобразует события `,c.jsx(t.code,{children:`turn.failed`}),` и `,c.jsx(t.code,{children:`error`}),` в итоговые ошибки и регистрирует пустые сбойные ответы в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'codex-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(t.code,{children:`type`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой NDJSON `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии распознанных событий Codex.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов Codex CLI в нормализованный объект `,c.jsx(t.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCodexCliParser } from '@dxtmisha/ai'

const parser = new AiCodexCliParser()

const stdout = [
  JSON.stringify({ type: 'thread.started', thread_id: 'thread-42' }),
  JSON.stringify({
    type: 'item.completed',
    item: { id: 'item_1', type: 'agent_message', text: 'Готово.' }
  }),
  JSON.stringify({
    type: 'turn.completed',
    usage: { input_tokens: 100, cached_input_tokens: 40, output_tokens: 30 }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'gpt-5-codex')

const action = parser.parseStreamLine('{"type":"thread.started","thread_id":"thread-42"}')
// { type: 'metadata', id: 'thread-42' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aicodexcliusage`,children:`AiCodexCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — общее количество входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached_input_tokens?: number`}),` — количество кэшированных входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexcliitem`,children:`AiCodexCliItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — уникальный идентификатор элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип элемента (например, `,c.jsx(t.code,{children:`'agent_message'`}),`, `,c.jsx(t.code,{children:`'reasoning'`}),`, `,c.jsx(t.code,{children:`'command_execution'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — текстовое содержимое для сообщений или рассуждений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexcliturnerror`,children:`AiCodexCliTurnError`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — человекочитаемое сообщение об ошибке внутри событий `,c.jsx(t.code,{children:`turn.failed`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexclistreamevent`,children:`AiCodexCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'thread.started'`}),`, `,c.jsx(t.code,{children:`'turn.started'`}),`, `,c.jsx(t.code,{children:`'item.completed'`}),`, `,c.jsx(t.code,{children:`'turn.completed'`}),`, `,c.jsx(t.code,{children:`'turn.failed'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thread_id?: string`}),` — идентификатор треда в событиях `,c.jsx(t.code,{children:`thread.started`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: AiCodexCliItem`}),` — данные элемента в событиях `,c.jsx(t.code,{children:`item.*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCodexCliUsage`}),` — метрики токенов в событиях `,c.jsx(t.code,{children:`turn.completed`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiCodexCliTurnError`}),` — данные ошибки в событиях `,c.jsx(t.code,{children:`turn.failed`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — сообщение об ошибке в верхнеуровневых событиях `,c.jsx(t.code,{children:`error`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};