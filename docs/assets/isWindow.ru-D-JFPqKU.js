import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isWindow - Проверка объекта Window`}),`
`,c.jsx(n.h1,{id:`iswindow`,children:c.jsx(n.code,{children:`isWindow`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли переданный элемент или значение глобальным объектом браузера `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Сначала выполняет проверку `,c.jsx(n.code,{children:`isDomRuntime()`}),`, чтобы убедиться, что код запущен в DOM-окружении (предотвращая ошибки при серверном рендеринге SSR), а затем сравнивает `,c.jsx(n.code,{children:`element === window`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: E`}),` — Проверяемый элемент или значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`element is E & Window`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Возвращает `,c.jsx(n.code,{children:`true`}),`, если код выполняется в браузере и `,c.jsx(n.code,{children:`element`}),` строго равен `,c.jsx(n.code,{children:`window`}),`, иначе `,c.jsx(n.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) в TypeScript, сужая `,c.jsx(n.code,{children:`E`}),` до `,c.jsx(n.code,{children:`E & Window`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isWindow } from '@dxtmisha/functional-basic'

// Успешная валидация
console.log(isWindow(window)) // true
console.log(isWindow(globalThis.window)) // true

// Другие DOM-узлы и значения
console.log(isWindow(document)) // false
console.log(isWindow(document.body)) // false
console.log(isWindow({})) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};