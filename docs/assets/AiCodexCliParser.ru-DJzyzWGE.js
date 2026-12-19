import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCodexCliParser - Парсер вывода OpenAI Codex CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicodexcliparser`,children:`Класс AiCodexCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCodexCliParser`}),` наследует `,c.jsx(n.code,{children:`AiCliParser`}),` и преобразует потоковые события NDJSON, возвращаемые OpenAI Codex CLI (`,c.jsx(n.code,{children:`codex exec --json`}),`), а также метрики токенов Codex в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(n.code,{children:`thread.started`}),` (с непустым `,c.jsx(n.code,{children:`thread_id`}),`), `,c.jsx(n.code,{children:`item.completed`}),` (`,c.jsx(n.code,{children:`agent_message`}),`), `,c.jsx(n.code,{children:`turn.completed`}),`, `,c.jsx(n.code,{children:`turn.failed`}),` и верхнеуровневые `,c.jsx(n.code,{children:`error`}),` в действия `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый откат при непотоковой генерации`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` агрегирует распознанные события NDJSON в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, сохраняя обычный текст, JSON-массивы и сторонние JSON-объекты при отсутствии событий Codex.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация статистики токенов`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` переводит `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cached_input_tokens`}),` и `,c.jsx(n.code,{children:`output_tokens`}),` в формат `,c.jsx(n.code,{children:`AiCliUsage`}),` (с ограничением `,c.jsx(n.code,{children:`noCache`}),` снизу нулём, сохранением `,c.jsx(n.code,{children:`0`}),` и фильтрацией неконечных чисел).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — преобразует события `,c.jsx(n.code,{children:`turn.failed`}),` и `,c.jsx(n.code,{children:`error`}),` в итоговые ошибки и регистрирует пустые сбойные ответы в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'codex-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(n.code,{children:`type`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой NDJSON `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии распознанных событий Codex.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage`}),` — Преобразует сырые счётчики токенов Codex CLI в нормализованный объект `,c.jsx(n.code,{children:`AiCliUsage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCodexCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aicodexcliusage`,children:`AiCodexCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — общее количество входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached_input_tokens?: number`}),` — количество кэшированных входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexcliitem`,children:`AiCodexCliItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — уникальный идентификатор элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип элемента (например, `,c.jsx(n.code,{children:`'agent_message'`}),`, `,c.jsx(n.code,{children:`'reasoning'`}),`, `,c.jsx(n.code,{children:`'command_execution'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — текстовое содержимое для сообщений или рассуждений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexcliturnerror`,children:`AiCodexCliTurnError`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — человекочитаемое сообщение об ошибке внутри событий `,c.jsx(n.code,{children:`turn.failed`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexclistreamevent`,children:`AiCodexCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'thread.started'`}),`, `,c.jsx(n.code,{children:`'turn.started'`}),`, `,c.jsx(n.code,{children:`'item.completed'`}),`, `,c.jsx(n.code,{children:`'turn.completed'`}),`, `,c.jsx(n.code,{children:`'turn.failed'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thread_id?: string`}),` — идентификатор треда в событиях `,c.jsx(n.code,{children:`thread.started`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: AiCodexCliItem`}),` — данные элемента в событиях `,c.jsx(n.code,{children:`item.*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCodexCliUsage`}),` — метрики токенов в событиях `,c.jsx(n.code,{children:`turn.completed`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiCodexCliTurnError`}),` — данные ошибки в событиях `,c.jsx(n.code,{children:`turn.failed`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — сообщение об ошибке в верхнеуровневых событиях `,c.jsx(n.code,{children:`error`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};