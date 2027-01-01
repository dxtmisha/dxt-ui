import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/toAiOutput - Создание спецификации структурированного вывода`}),`
`,c.jsx(t.h1,{id:`toaioutput`,children:c.jsx(t.code,{children:`toAiOutput`})}),`
`,c.jsxs(t.p,{children:[`Преобразует `,c.jsx(t.code,{children:`AiObjectSchema<TOutput>`}),` (Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK, `,c.jsx(t.code,{children:`LazySchema`}),`, чистый `,c.jsx(t.code,{children:`JSONSchema7`}),` или `,c.jsx(t.code,{children:`AiSchemaOptions`}),`) в спецификацию `,c.jsxs(t.strong,{children:[`Vercel AI SDK `,c.jsx(t.code,{children:`Output.object(...)`})]}),` для гарантированной генерации JSON по схеме.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Распознаёт обёртку `,c.jsx(t.code,{children:`AiSchemaOptions`}),` (`,c.jsx(t.code,{children:`{ schema, name?, description? }`}),`) и передаёт опциональные `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),` в `,c.jsx(t.code,{children:`Output.object()`}),` только если они определены, исключая ложное срабатывание на схемах с полями `,c.jsx(t.code,{children:`.schema`}),`, `,c.jsx(t.code,{children:`~standard`}),`, `,c.jsx(t.code,{children:`$schema`}),`, `,c.jsx(t.code,{children:`properties`}),` или `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Передаёт нативные схемы `,c.jsx(t.code,{children:`FlexibleSchema`}),` (функции `,c.jsx(t.code,{children:`LazySchema`}),`, `,c.jsx(t.code,{children:`~standard`}),` Standard Schema включая Zod v4 и Zod v3.24+, объекты `,c.jsx(t.code,{children:`jsonSchema()`}),`/`,c.jsx(t.code,{children:`zodSchema()`}),`) напрямую без повторной обёртки, а устаревшие схемы Zod v3 (без `,c.jsx(t.code,{children:`~standard`}),`) адаптирует через `,c.jsx(t.code,{children:`zodSchema()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Автоматически оборачивает обычные объекты `,c.jsx(t.code,{children:`JSONSchema7`}),` (и readonly-литералы `,c.jsx(t.code,{children:`as const`}),` `,c.jsx(t.code,{children:`AiJsonSchema`}),`) через `,c.jsx(t.code,{children:`jsonSchema<TOutput>()`}),`, позволяя описывать JSON-ответы без установки сторонних библиотек валидации.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: AiObjectSchema<TOutput>`}),` — Целевая схема или объект опций схемы (`,c.jsx(t.code,{children:`AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiSchemaInput<TOutput>`}),` — схема валидации (`,c.jsx(t.code,{children:`FlexibleSchema<TOutput>`}),`) или сырой/readonly `,c.jsx(t.code,{children:`JSONSchema7`}),` (`,c.jsx(t.code,{children:`AiJsonSchema`}),`) при передаче `,c.jsx(t.code,{children:`AiSchemaOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — опциональное имя схемы для подсказки провайдеру.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string`}),` — опциональное описание схемы для подсказки провайдеру.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOutput = Record<string, unknown>`}),` — ожидаемый TypeScript-тип распарсенного JSON-объекта.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`OutputInterface<TOutput>`}),` — спецификация структурированного вывода Vercel AI SDK, совместимая с `,c.jsx(t.code,{children:`generateText({ output })`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiOutput } from '@dxtmisha/ai'

// Прямая передача JSON Schema
const directOutput = toAiOutput({
  type: 'object',
  properties: {
    summary: { type: 'string' }
  },
  required: ['summary']
})

// Обёртка опций схемы с подсказками name и description
const output = toAiOutput({
  schema: {
    type: 'object',
    properties: {
      intent: { type: 'string', enum: ['sales', 'support'] },
      priority: { type: 'number' }
    },
    required: ['intent', 'priority']
  },
  name: 'TicketClassification',
  description: 'Классификация клиентского обращения'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};