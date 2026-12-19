import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/executePromise - Выполнить Promise или функцию`}),`
`,c.jsx(n.h1,{id:`executepromise`,children:c.jsx(n.code,{children:`executePromise`})}),`
`,c.jsx(n.p,{children:`Надежная утилита для безопасного выполнения и ожидания результатов из различных источников. Она обрабатывает синхронные значения, промисы (Promises) и функции (как синхронные, так и асинхронные), гарантируя, что конечный результат всегда будет разрешен и возвращен в виде промиса.`}),`
`,c.jsxs(n.p,{children:[`Внутренне она использует `,c.jsx(n.code,{children:`executeFunction`}),` для вызова функций, а затем проверяет, является ли результат промисом, чтобы дождаться его завершения.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback`}),` — Функция, промис или значение. Вызов без аргументов разрешается в `,c.jsx(n.code,{children:`undefined`}),` и допустим, если тип результата его принимает.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...args: Args`}),` (опционально) — Аргументы, которые будут переданы в функцию, если `,c.jsx(n.code,{children:`callback`}),` является вызываемым.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<Awaited<T>>`}),` — Промис с вычисленным или переданным значением. Если источник может отсутствовать, результат включает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executePromise } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};