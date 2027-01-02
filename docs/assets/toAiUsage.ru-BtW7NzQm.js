import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/toAiUsage - Нормализация статистики токенов`}),`
`,c.jsx(t.h1,{id:`toaiusage`,children:c.jsx(t.code,{children:`toAiUsage`})}),`
`,c.jsxs(t.p,{children:[`Формирует нормализованный объект `,c.jsx(t.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(t.code,{children:`AiCliUsage`}),`) формата Vercel AI SDK v4 из опциональных счётчиков токенов. Используется в CLI-парсерах и парсере HTTP/SSE-эндпоинта для гарантии единой и валидной структуры статистики.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Принимает опциональный или допускающий `,c.jsx(t.code,{children:`null`}),` объект `,c.jsx(t.code,{children:`Readonly<AiUsageInput>`}),` (если аргумент не передан либо равен `,c.jsx(t.code,{children:`undefined`}),`/`,c.jsx(t.code,{children:`null`}),`, все поля токенов заполняются `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Пропускает каждую метрику через `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`toFiniteNumber()`})}),`, сохраняя валидные нулевые счётчики `,c.jsx(t.code,{children:`0`}),` и преобразуя `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, `,c.jsx(t.code,{children:`-Infinity`}),` и нечисловые значения в `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Не мутирует входной объект и при каждом вызове создаёт новые экземпляры `,c.jsx(t.code,{children:`inputTokens`}),` и `,c.jsx(t.code,{children:`outputTokens`}),`, исключая разделяемое состояние.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metrics?: Readonly<AiUsageInput> | null`}),` — Опциональные частичные счётчики токенов:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTotal?: number`}),` — Общее число входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputNoCache?: number`}),` — Входные токены без кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputCacheRead?: number`}),` — Входные токены, прочитанные из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputCacheWrite?: number`}),` — Входные токены, записанные в кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTotal?: number`}),` — Общее число выходных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputText?: number`}),` — Текстовые выходные токены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputReasoning?: number`}),` — Выходные токены рассуждений.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliUsage`}),` — Нормализованный объект статистики токенов Vercel AI SDK v4:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens`}),`: `,c.jsx(t.code,{children:`{ total, noCache, cacheRead, cacheWrite }`}),` (`,c.jsx(t.code,{children:`number | undefined`}),` для каждого поля).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens`}),`: `,c.jsx(t.code,{children:`{ total, text, reasoning }`}),` (`,c.jsx(t.code,{children:`number | undefined`}),` для каждого поля).`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`вспомогательная-функция-tofinitenumber`,children:[`Вспомогательная функция: `,c.jsx(t.code,{children:`toFiniteNumber`})]}),`
`,c.jsxs(t.p,{children:[`Возвращает числовое значение без изменений, если `,c.jsx(t.code,{children:`typeof value === 'number'`}),` и `,c.jsx(t.code,{children:`Number.isFinite(value)`}),` истинно, иначе возвращает `,c.jsx(t.code,{children:`undefined`}),`. `,c.jsx(t.strong,{children:`Не`}),` выполняет приведение строк, булевых значений или `,c.jsx(t.code,{children:`bigint`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Произвольное значение для проверки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — Конечное число (включая `,c.jsx(t.code,{children:`0`}),` и отрицательные числа) либо `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiUsage, toFiniteNumber } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};