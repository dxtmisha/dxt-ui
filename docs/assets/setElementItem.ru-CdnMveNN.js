import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItem - Изменение значения элемента по ключу`}),`
`,c.jsx(t.h1,{id:`setelementitem`,children:c.jsx(t.code,{children:`setElementItem`})}),`
`,c.jsx(t.p,{children:`Изменяет значение свойства или атрибута DOM-элемента, найденного по селектору или переданного напрямую. Если свойство является объектом (и не массивом), выполняется слияние с новыми данными.`}),`
`,c.jsxs(t.p,{children:[`Функция обеспечивает защиту от `,c.jsx(t.strong,{children:`Prototype Pollution`}),` через `,c.jsx(t.code,{children:`isPrototypeKey`}),` (игнорирует ключи `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), поддерживает CSS-переменные (`,c.jsx(t.code,{children:`--*`}),`) и kebab-case свойства в объекте стилей, корректно удаляет стили или атрибуты при передаче `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, а также сериализует логические `,c.jsx(t.code,{children:`aria-*`}),` атрибуты в строки `,c.jsx(t.code,{children:`"true"`}),` / `,c.jsx(t.code,{children:`"false"`}),` (и устанавливает `,c.jsx(t.code,{children:`""`}),` либо удаляет атрибут для стандартных boolean-атрибутов).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Элемент, объект `,c.jsx(t.code,{children:`window`}),` или CSS-селектор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: K | string | null`}),` — Ключ свойства, имя атрибута или стиля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: V | Record<string, V> | unknown`}),` — Новое значение, функция, возвращающая значение, или объект для слияния.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если свойство или атрибут были успешно установлены, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItem } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};