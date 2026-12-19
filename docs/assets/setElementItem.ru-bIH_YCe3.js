import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItem - Изменение значения элемента по ключу`}),`
`,c.jsx(n.h1,{id:`setelementitem`,children:c.jsx(n.code,{children:`setElementItem`})}),`
`,c.jsx(n.p,{children:`Изменяет значение свойства или атрибута DOM-элемента, найденного по селектору или переданного напрямую. Если свойство является объектом (и не массивом), выполняется слияние с новыми данными.`}),`
`,c.jsxs(n.p,{children:[`Функция обеспечивает защиту от `,c.jsx(n.strong,{children:`Prototype Pollution`}),` через `,c.jsx(n.code,{children:`isPrototypeKey`}),` (игнорирует ключи `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), поддерживает CSS-переменные (`,c.jsx(n.code,{children:`--*`}),`) и kebab-case свойства в объекте стилей, корректно удаляет стили или атрибуты при передаче `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, а также сериализует логические `,c.jsx(n.code,{children:`aria-*`}),` атрибуты в строки `,c.jsx(n.code,{children:`"true"`}),` / `,c.jsx(n.code,{children:`"false"`}),` (и устанавливает `,c.jsx(n.code,{children:`""`}),` либо удаляет атрибут для стандартных boolean-атрибутов).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Элемент, объект `,c.jsx(n.code,{children:`window`}),` или CSS-селектор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: K | string | null`}),` — Ключ свойства, имя атрибута или стиля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: V | Record<string, V> | unknown`}),` — Новое значение, функция, возвращающая значение, или объект для слияния.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если свойство или атрибут были успешно установлены, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItem } from '@dxtmisha/functional-basic'

// Изменение текстового содержимого
setElementItem('#my-div', 'textContent', 'Новый текст')

// Слияние стилей, включая kebab-case и CSS custom properties
setElementItem(document.body, 'style', {
  backgroundColor: 'red',
  'font-size': '16px',
  '--brand-color': '#0055ff'
})

// Очистка стиля или переменной через null / undefined
setElementItem(document.body, 'style', {
  backgroundColor: null,
  '--brand-color': undefined
})

// Установка атрибута (если свойства нет в объекте)
setElementItem('input', 'placeholder', 'Введите данные...')

// Установка ARIA атрибутов ('true' / 'false')
setElementItem('button', 'aria-expanded', true)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};