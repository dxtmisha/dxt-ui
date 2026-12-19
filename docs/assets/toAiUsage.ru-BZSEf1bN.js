import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/toAiUsage - Нормализация статистики токенов`}),`
`,c.jsx(n.h1,{id:`toaiusage`,children:c.jsx(n.code,{children:`toAiUsage`})}),`
`,c.jsxs(n.p,{children:[`Формирует нормализованный объект `,c.jsx(n.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(n.code,{children:`AiCliUsage`}),`) формата Vercel AI SDK v4 из опциональных счётчиков токенов. Используется в CLI-парсерах и парсере HTTP/SSE-эндпоинта для гарантии единой и валидной структуры статистики.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Принимает опциональный или допускающий `,c.jsx(n.code,{children:`null`}),` объект `,c.jsx(n.code,{children:`Readonly<AiUsageInput>`}),` (если аргумент не передан либо равен `,c.jsx(n.code,{children:`undefined`}),`/`,c.jsx(n.code,{children:`null`}),`, все поля токенов заполняются `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Пропускает каждую метрику через `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`toFiniteNumber()`})}),`, сохраняя валидные нулевые счётчики `,c.jsx(n.code,{children:`0`}),` и преобразуя `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, `,c.jsx(n.code,{children:`-Infinity`}),` и нечисловые значения в `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Не мутирует входной объект и при каждом вызове создаёт новые экземпляры `,c.jsx(n.code,{children:`inputTokens`}),` и `,c.jsx(n.code,{children:`outputTokens`}),`, исключая разделяемое состояние.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metrics?: Readonly<AiUsageInput> | null`}),` — Опциональные частичные счётчики токенов:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTotal?: number`}),` — Общее число входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputNoCache?: number`}),` — Входные токены без кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputCacheRead?: number`}),` — Входные токены, прочитанные из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputCacheWrite?: number`}),` — Входные токены, записанные в кэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTotal?: number`}),` — Общее число выходных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputText?: number`}),` — Текстовые выходные токены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputReasoning?: number`}),` — Выходные токены рассуждений.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliUsage`}),` — Нормализованный объект статистики токенов Vercel AI SDK v4:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens`}),`: `,c.jsx(n.code,{children:`{ total, noCache, cacheRead, cacheWrite }`}),` (`,c.jsx(n.code,{children:`number | undefined`}),` для каждого поля).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens`}),`: `,c.jsx(n.code,{children:`{ total, text, reasoning }`}),` (`,c.jsx(n.code,{children:`number | undefined`}),` для каждого поля).`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`вспомогательная-функция-tofinitenumber`,children:[`Вспомогательная функция: `,c.jsx(n.code,{children:`toFiniteNumber`})]}),`
`,c.jsxs(n.p,{children:[`Возвращает числовое значение без изменений, если `,c.jsx(n.code,{children:`typeof value === 'number'`}),` и `,c.jsx(n.code,{children:`Number.isFinite(value)`}),` истинно, иначе возвращает `,c.jsx(n.code,{children:`undefined`}),`. `,c.jsx(n.strong,{children:`Не`}),` выполняет приведение строк, булевых значений или `,c.jsx(n.code,{children:`bigint`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Произвольное значение для проверки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Конечное число (включая `,c.jsx(n.code,{children:`0`}),` и отрицательные числа) либо `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiUsage, toFiniteNumber } from '@dxtmisha/ai'

const usage = toAiUsage({
  inputTotal: 1500,
  inputNoCache: 1200,
  inputCacheRead: 300,
  outputTotal: 420,
  outputText: 320,
  outputReasoning: 100
})

// {
//   inputTokens: { total: 1500, noCache: 1200, cacheRead: 300, cacheWrite: undefined },
//   outputTokens: { total: 420, text: 320, reasoning: 100 }
// }

const empty = toAiUsage()
// Все поля в inputTokens и outputTokens равны undefined

toFiniteNumber(0)          // 0
toFiniteNumber(Number.NaN) // undefined
toFiniteNumber('42')       // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};