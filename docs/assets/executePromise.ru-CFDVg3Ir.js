import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/executePromise - Выполнить Promise или функцию`}),`
`,c.jsx(t.h1,{id:`executepromise`,children:c.jsx(t.code,{children:`executePromise`})}),`
`,c.jsx(t.p,{children:`Надежная утилита для безопасного выполнения и ожидания результатов из различных источников. Она обрабатывает синхронные значения, промисы (Promises) и функции (как синхронные, так и асинхронные), гарантируя, что конечный результат всегда будет разрешен и возвращен в виде промиса.`}),`
`,c.jsxs(t.p,{children:[`Внутренне она использует `,c.jsx(t.code,{children:`executeFunction`}),` для вызова функций, а затем проверяет, является ли результат промисом, чтобы дождаться его завершения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback`}),` — Функция, промис или значение. Вызов без аргументов разрешается в `,c.jsx(t.code,{children:`undefined`}),` и допустим, если тип результата его принимает.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...args: Args`}),` (опционально) — Аргументы, которые будут переданы в функцию, если `,c.jsx(t.code,{children:`callback`}),` является вызываемым.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<Awaited<T>>`}),` — Промис с вычисленным или переданным значением. Если источник может отсутствовать, результат включает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executePromise } from '@dxtmisha/functional-basic'

// 1. Ожидание асинхронной функции
const fetchData = async (id: number) => {
  return await fetch(\`/api/user/\${id}\`).then(res => res.json())
}
const user = await executePromise(fetchData, 123)

// 2. Обработка синхронной функции
const getName = () => 'Иван Иванов'
const name = await executePromise(getName) // возвращает Promise, разрешающийся в 'Иван Иванов'

// 3. Разрешение статического значения
const result = await executePromise('Мгновенные данные')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};