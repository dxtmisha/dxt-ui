import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/toAiOutput - Создание спецификации структурированного вывода`}),`
`,c.jsx(n.h1,{id:`toaioutput`,children:c.jsx(n.code,{children:`toAiOutput`})}),`
`,c.jsxs(n.p,{children:[`Преобразует `,c.jsx(n.code,{children:`AiObjectSchema<TOutput>`}),` (Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK, `,c.jsx(n.code,{children:`LazySchema`}),`, чистый `,c.jsx(n.code,{children:`JSONSchema7`}),` или `,c.jsx(n.code,{children:`AiSchemaOptions`}),`) в спецификацию `,c.jsxs(n.strong,{children:[`Vercel AI SDK `,c.jsx(n.code,{children:`Output.object(...)`})]}),` для гарантированной генерации JSON по схеме.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Распознаёт обёртку `,c.jsx(n.code,{children:`AiSchemaOptions`}),` (`,c.jsx(n.code,{children:`{ schema, name?, description? }`}),`) и передаёт опциональные `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),` в `,c.jsx(n.code,{children:`Output.object()`}),` только если они определены, исключая ложное срабатывание на схемах с полями `,c.jsx(n.code,{children:`.schema`}),`, `,c.jsx(n.code,{children:`~standard`}),`, `,c.jsx(n.code,{children:`$schema`}),`, `,c.jsx(n.code,{children:`properties`}),` или `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Передаёт нативные схемы `,c.jsx(n.code,{children:`FlexibleSchema`}),` (функции `,c.jsx(n.code,{children:`LazySchema`}),`, `,c.jsx(n.code,{children:`~standard`}),` Standard Schema включая Zod v4 и Zod v3.24+, объекты `,c.jsx(n.code,{children:`jsonSchema()`}),`/`,c.jsx(n.code,{children:`zodSchema()`}),`) напрямую без повторной обёртки, а устаревшие схемы Zod v3 (без `,c.jsx(n.code,{children:`~standard`}),`) адаптирует через `,c.jsx(n.code,{children:`zodSchema()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Автоматически оборачивает обычные объекты `,c.jsx(n.code,{children:`JSONSchema7`}),` (и readonly-литералы `,c.jsx(n.code,{children:`as const`}),` `,c.jsx(n.code,{children:`AiJsonSchema`}),`) через `,c.jsx(n.code,{children:`jsonSchema<TOutput>()`}),`, позволяя описывать JSON-ответы без установки сторонних библиотек валидации.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: AiObjectSchema<TOutput>`}),` — Целевая схема или объект опций схемы (`,c.jsx(n.code,{children:`AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiSchemaInput<TOutput>`}),` — схема валидации (`,c.jsx(n.code,{children:`FlexibleSchema<TOutput>`}),`) или сырой/readonly `,c.jsx(n.code,{children:`JSONSchema7`}),` (`,c.jsx(n.code,{children:`AiJsonSchema`}),`) при передаче `,c.jsx(n.code,{children:`AiSchemaOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — опциональное имя схемы для подсказки провайдеру.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string`}),` — опциональное описание схемы для подсказки провайдеру.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOutput = Record<string, unknown>`}),` — ожидаемый TypeScript-тип распарсенного JSON-объекта.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`OutputInterface<TOutput>`}),` — спецификация структурированного вывода Vercel AI SDK, совместимая с `,c.jsx(n.code,{children:`generateText({ output })`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiOutput } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};