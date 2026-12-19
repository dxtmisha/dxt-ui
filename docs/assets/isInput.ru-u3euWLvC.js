import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isInput - Проверка на элемент ввода`}),`
`,c.jsx(n.h1,{id:`isinput`,children:c.jsx(n.code,{children:`isInput`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли `,c.jsx(n.code,{children:`HTMLElement`}),` полем ввода (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`) или редактируемым содержимым. Явный `,c.jsx(n.code,{children:`contenteditable="false"`}),` не делает обычный элемент редактируемым; поддерживаются пустой атрибут, значение `,c.jsx(n.code,{children:`"true"`}),` и нативное состояние `,c.jsx(n.code,{children:`isContentEditable`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`false`}),` при SSR, для произвольных значений, не-HTML-узлов и нередактируемых HTML-элементов. По умолчанию истинные свойства `,c.jsx(n.code,{children:`disabled`}),` или `,c.jsx(n.code,{children:`readOnly`}),` исключают элемент. Значение `,c.jsx(n.code,{children:`true`}),` во втором аргументе отключает только эти проверки свойств и не превращает обычный элемент в поле ввода.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: unknown`}),` — проверяемый элемент или произвольное значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`includeDisabled?: boolean`}),` — (Необязательно) если `,c.jsx(n.code,{children:`true`}),`, не проверять свойства `,c.jsx(n.code,{children:`readOnly`}),` и `,c.jsx(n.code,{children:`disabled`}),` (вернёт `,c.jsx(n.code,{children:`true`}),` даже для заблокированных полей ввода).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`element is HTMLElement`}),`) — `,c.jsx(n.code,{children:`true`}),`, если элемент является полем ввода или редактируемым, иначе `,c.jsx(n.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая `,c.jsx(n.code,{children:`element`}),` до `,c.jsx(n.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isInput } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
isInput(input) // true

const div = document.createElement('div')
isInput(div) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};