import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElement - Получение HTML-элемента`}),`
`,c.jsx(n.h1,{id:`getelement`,children:c.jsx(n.code,{children:`getElement`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`Element`}),` (HTML-узел) документа. Утилита принимает на вход строку-селектор, объект `,c.jsx(n.code,{children:`Window`}),` или готовый `,c.jsx(n.code,{children:`Element`}),` и возвращает соответствующий DOM-узел, если выполнение происходит в браузере.`]}),`
`,c.jsx(n.h3,{id:`особенности-работы-в-ssr-и-граничные-случаи`,children:`Особенности работы в SSR и граничные случаи:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строковые селекторы в SSR`}),`: В средах без DOM (серверный рендеринг Node.js / Nitro) поиск элементов невозможен, поэтому для любых строковых селекторов функция безопасно возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовые элементы (Unwrapper)`}),`: Если в функцию передан уже существующий объект `,c.jsx(n.code,{children:`Element`}),` (HTML, SVG, виртуальный узел или mock в тестах), функция возвращает его как есть без изменений, работая как прозрачная обёртка.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Объект `,c.jsx(n.code,{children:`Window`})]}),`: При передаче `,c.jsx(n.code,{children:`Window`}),` в браузере возвращается `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Значения `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`})]}),`: При передаче `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),` функция сразу возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — CSS-селектор (например, `,c.jsx(n.code,{children:`'.btn'`}),`), объект `,c.jsx(n.code,{children:`Window`}),` или уже существующий узел `,c.jsx(n.code,{children:`Element`}),` (HTML, SVG).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`R | undefined`}),` — найденный или переданный DOM-узел, либо `,c.jsx(n.code,{children:`document.body`}),`, если был передан `,c.jsx(n.code,{children:`Window`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если элемент не найден или DOM недоступен.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElement } from '@dxtmisha/functional-basic'

// Поиск по селектору
const btn = getElement('.submit-btn')

// Передача существующего элемента (в DOM и SSR возвращает сам элемент)
const sameBtn = getElement(btn)

// Передача Window вернет document.body
const body = getElement(window)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};