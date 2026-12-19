import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getAttributes - Получение атрибутов элемента`}),`
`,c.jsx(n.h1,{id:`getattributes`,children:c.jsx(n.code,{children:`getAttributes`})}),`
`,c.jsx(n.p,{children:`Извлекает все атрибуты DOM-элемента (включая SVG) и возвращает простой объект с именами и значениями. Элемент можно передать напрямую или найти по CSS-селектору.`}),`
`,c.jsxs(n.p,{children:[`Функция использует `,c.jsx(n.code,{children:`getElement`}),` для поиска целевого узла. Если элемент не найден или передан пустой аргумент, возвращается пустой объект `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.p,{children:[`При передаче `,c.jsx(n.code,{children:`window`}),` читаются атрибуты `,c.jsx(n.code,{children:`document.body`}),`. Значения остаются строками, включая пустые булевы атрибуты; отсутствующее значение представлено как `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — DOM-элемент, объект Window, строка с CSS-селектором для его поиска или `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Record<string, string | undefined>`}),` — Объект, где ключами являются названия атрибутов (например, `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`class`}),`, `,c.jsx(n.code,{children:`data-value`}),`), а значениями — их содержимое.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getAttributes } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};