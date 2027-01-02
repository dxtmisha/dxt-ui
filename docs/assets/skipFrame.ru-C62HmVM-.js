import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/skipFrame - Пропуск кадров анимации`}),`
`,c.jsx(t.h1,{id:`skipframe`,children:c.jsx(t.code,{children:`skipFrame`})}),`
`,c.jsxs(t.p,{children:[`Асинхронная утилита, которая пропускает указанное количество кадров анимации (`,c.jsx(t.code,{children:`requestAnimationFrame`}),`) или выполняет функцию обратного вызова внутри них.`]}),`
`,c.jsx(t.p,{children:`Она полезна для ожидания обновления DOM, завершения перерисовки браузера перед выполнением следующей операции (например, перед чтением размеров элементов или обработкой рендеринга), а также для выполнения кода на определенном кадре анимации.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`SSR поведение:`}),`
В средах без DOM (например, SSR) `,c.jsx(t.code,{children:`requestAnimationFrame`}),` не используется. Функция разрешается немедленно без вызова `,c.jsx(t.code,{children:`requestAnimationFrame`}),`, предотвращая блокировку потока на сервере.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Опциональная функция обратного вызова, которая будет выполнена на целевом кадре анимации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`count?: number = 1`}),` — Количество кадров анимации для пропуска (по умолчанию `,c.jsx(t.code,{children:`1`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<T | void>`}),` — Промис, разрешающийся на кадре анимации с результатом выполнения коллбэка (или `,c.jsx(t.code,{children:`undefined`}),`, если коллбэк не передан).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { skipFrame } from '@dxtmisha/functional-basic'

// Ожидание следующего кадра (1 кадр по умолчанию)
await skipFrame()

// Пропуск нескольких кадров (например, 2 кадра)
await skipFrame(undefined, 2)

// Выполнение коллбэка после пропуска кадров
const result = await skipFrame(() => {
  return document.getElementById('box')?.getBoundingClientRect()
}, 2)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};