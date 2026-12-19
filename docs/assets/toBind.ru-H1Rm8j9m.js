import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/toBind - Глубокое объединение свойств`}),`
`,c.jsx(n.h1,{id:`tobind`,children:c.jsx(n.code,{children:`toBind`})}),`
`,c.jsxs(n.p,{children:[`Объединяет два объекта свойств, интеллектуально обрабатывая свойства `,c.jsx(n.code,{children:`class`}),` и `,c.jsx(n.code,{children:`style`}),`. Если оба объекта содержат классы или стили, они объединяются в массив для предотвращения перезаписи. Другие свойства из второго объекта (`,c.jsx(n.code,{children:`value`}),`) перезапишут свойства в первом объекте (`,c.jsx(n.code,{children:`extra`}),`).`]}),`
`,c.jsx(n.h3,{id:`как-это-работает-механизм-слияния`,children:`Как это работает (Механизм слияния)`}),`
`,c.jsx(n.p,{children:`Функция принимает два объекта и возвращает новый объект, объединяя их свойства по следующим правилам:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обычные свойства:`}),` Свойства из второго объекта (`,c.jsx(n.code,{children:`value`}),`) заменяют свойства с таким же именем из первого объекта (`,c.jsx(n.code,{children:`extra`}),`). Это стандартное поведение оператора spread (`,c.jsx(n.code,{children:`...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Свойство `,c.jsx(n.code,{children:`class`}),`:`]}),` Если свойство `,c.jsx(n.code,{children:`class`}),` присутствует `,c.jsx(n.strong,{children:`только в одном`}),` из объектов, оно переносится как есть. Если же класс указан `,c.jsx(n.strong,{children:`в обоих`}),` объектах, функция не перезаписывает их, а объединяет в массив `,c.jsx(n.code,{children:`[extra.class, value.class]`}),`. Это позволяет сохранить все классы, переданные в компонент.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Свойство `,c.jsx(n.code,{children:`style`}),`:`]}),` Работает аналогично классам. Присутствие стилей в обоих объектах приведет к их объединению в массив `,c.jsx(n.code,{children:`[extra.style, value.style]`}),`, что необходимо для корректного применения всех стилей средствами Vue.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?: ItemList`}),` — Базовый объект свойств (например, свойства по умолчанию или внутренние).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ItemList`}),` — Объект свойств для объединения с базовым (например, пользовательские свойства).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ConstrBind<R>`}),` — Объединенный объект свойств.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toBind } from '@dxtmisha/functional'

const base = { class: 'btn', style: { color: 'red' }, id: 'my-btn' }
const mod = { class: 'btn--large', style: { margin: '10px' }, id: 'primary-btn' }

const result = toBind(base, mod)
/* 
Результат: { 
  id: 'primary-btn', 
  class: ['btn', 'btn--large'], 
  style: [{ color: 'red' }, { margin: '10px' }] 
}
*/
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};