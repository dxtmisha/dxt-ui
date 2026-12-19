import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/skipFrame - Пропуск кадров анимации`}),`
`,c.jsx(n.h1,{id:`skipframe`,children:c.jsx(n.code,{children:`skipFrame`})}),`
`,c.jsxs(n.p,{children:[`Асинхронная утилита, которая пропускает указанное количество кадров анимации (`,c.jsx(n.code,{children:`requestAnimationFrame`}),`) или выполняет функцию обратного вызова внутри них.`]}),`
`,c.jsx(n.p,{children:`Она полезна для ожидания обновления DOM, завершения перерисовки браузера перед выполнением следующей операции (например, перед чтением размеров элементов или обработкой рендеринга), а также для выполнения кода на определенном кадре анимации.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`SSR поведение:`}),`
В средах без DOM (например, SSR) `,c.jsx(n.code,{children:`requestAnimationFrame`}),` не используется. Функция разрешается немедленно без вызова `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, предотвращая блокировку потока на сервере.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Опциональная функция обратного вызова, которая будет выполнена на целевом кадре анимации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`count?: number = 1`}),` — Количество кадров анимации для пропуска (по умолчанию `,c.jsx(n.code,{children:`1`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<T | void>`}),` — Промис, разрешающийся на кадре анимации с результатом выполнения коллбэка (или `,c.jsx(n.code,{children:`undefined`}),`, если коллбэк не передан).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { skipFrame } from '@dxtmisha/functional-basic'

// Ожидание следующего кадра (1 кадр по умолчанию)
await skipFrame()

// Пропуск нескольких кадров (например, 2 кадра)
await skipFrame(undefined, 2)

// Выполнение коллбэка после пропуска кадров
const result = await skipFrame(() => {
  return document.getElementById('box')?.getBoundingClientRect()
}, 2)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};