import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getAttributes - Получение атрибутов элемента`}),`
`,c.jsx(t.h1,{id:`getattributes`,children:c.jsx(t.code,{children:`getAttributes`})}),`
`,c.jsx(t.p,{children:`Извлекает все атрибуты DOM-элемента (включая SVG) и возвращает простой объект с именами и значениями. Элемент можно передать напрямую или найти по CSS-селектору.`}),`
`,c.jsxs(t.p,{children:[`Функция использует `,c.jsx(t.code,{children:`getElement`}),` для поиска целевого узла. Если элемент не найден или передан пустой аргумент, возвращается пустой объект `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.p,{children:[`При передаче `,c.jsx(t.code,{children:`window`}),` читаются атрибуты `,c.jsx(t.code,{children:`document.body`}),`. Значения остаются строками, включая пустые булевы атрибуты; отсутствующее значение представлено как `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — DOM-элемент, объект Window, строка с CSS-селектором для его поиска или `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Record<string, string | undefined>`}),` — Объект, где ключами являются названия атрибутов (например, `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`class`}),`, `,c.jsx(t.code,{children:`data-value`}),`), а значениями — их содержимое.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getAttributes } from '@dxtmisha/functional-basic'

// У нас есть элемент: <div id="app" class="container" data-theme="dark"></div>

const attributes = getAttributes('#app')
console.log(attributes)
/*
{
  id: 'app',
  class: 'container',
  'data-theme': 'dark'
}
*/
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};