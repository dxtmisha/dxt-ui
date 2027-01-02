import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElement - Получение HTML-элемента`}),`
`,c.jsx(t.h1,{id:`getelement`,children:c.jsx(t.code,{children:`getElement`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`Element`}),` (HTML-узел) документа. Утилита принимает на вход строку-селектор, объект `,c.jsx(t.code,{children:`Window`}),` или готовый `,c.jsx(t.code,{children:`Element`}),` и возвращает соответствующий DOM-узел, если выполнение происходит в браузере.`]}),`
`,c.jsx(t.h3,{id:`особенности-работы-в-ssr-и-граничные-случаи`,children:`Особенности работы в SSR и граничные случаи:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строковые селекторы в SSR`}),`: В средах без DOM (серверный рендеринг Node.js / Nitro) поиск элементов невозможен, поэтому для любых строковых селекторов функция безопасно возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовые элементы (Unwrapper)`}),`: Если в функцию передан уже существующий объект `,c.jsx(t.code,{children:`Element`}),` (HTML, SVG, виртуальный узел или mock в тестах), функция возвращает его как есть без изменений, работая как прозрачная обёртка.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Объект `,c.jsx(t.code,{children:`Window`})]}),`: При передаче `,c.jsx(t.code,{children:`Window`}),` в браузере возвращается `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Значения `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`})]}),`: При передаче `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),` функция сразу возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — CSS-селектор (например, `,c.jsx(t.code,{children:`'.btn'`}),`), объект `,c.jsx(t.code,{children:`Window`}),` или уже существующий узел `,c.jsx(t.code,{children:`Element`}),` (HTML, SVG).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`R | undefined`}),` — найденный или переданный DOM-узел, либо `,c.jsx(t.code,{children:`document.body`}),`, если был передан `,c.jsx(t.code,{children:`Window`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если элемент не найден или DOM недоступен.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElement } from '@dxtmisha/functional-basic'

// Поиск по селектору
const btn = getElement('.submit-btn')

// Передача существующего элемента (в DOM и SSR возвращает сам элемент)
const sameBtn = getElement(btn)

// Передача Window вернет document.body
const body = getElement(window)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};