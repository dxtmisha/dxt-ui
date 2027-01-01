import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isInput - Проверка на элемент ввода`}),`
`,c.jsx(t.h1,{id:`isinput`,children:c.jsx(t.code,{children:`isInput`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли `,c.jsx(t.code,{children:`HTMLElement`}),` полем ввода (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`) или редактируемым содержимым. Явный `,c.jsx(t.code,{children:`contenteditable="false"`}),` не делает обычный элемент редактируемым; поддерживаются пустой атрибут, значение `,c.jsx(t.code,{children:`"true"`}),` и нативное состояние `,c.jsx(t.code,{children:`isContentEditable`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`false`}),` при SSR, для произвольных значений, не-HTML-узлов и нередактируемых HTML-элементов. По умолчанию истинные свойства `,c.jsx(t.code,{children:`disabled`}),` или `,c.jsx(t.code,{children:`readOnly`}),` исключают элемент. Значение `,c.jsx(t.code,{children:`true`}),` во втором аргументе отключает только эти проверки свойств и не превращает обычный элемент в поле ввода.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: unknown`}),` — проверяемый элемент или произвольное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`includeDisabled?: boolean`}),` — (Необязательно) если `,c.jsx(t.code,{children:`true`}),`, не проверять свойства `,c.jsx(t.code,{children:`readOnly`}),` и `,c.jsx(t.code,{children:`disabled`}),` (вернёт `,c.jsx(t.code,{children:`true`}),` даже для заблокированных полей ввода).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`element is HTMLElement`}),`) — `,c.jsx(t.code,{children:`true`}),`, если элемент является полем ввода или редактируемым, иначе `,c.jsx(t.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая `,c.jsx(t.code,{children:`element`}),` до `,c.jsx(t.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isInput } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
isInput(input) // true

const div = document.createElement('div')
isInput(div) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};