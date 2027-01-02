import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/toBind - Глубокое объединение свойств`}),`
`,c.jsx(t.h1,{id:`tobind`,children:c.jsx(t.code,{children:`toBind`})}),`
`,c.jsxs(t.p,{children:[`Объединяет два объекта свойств, интеллектуально обрабатывая свойства `,c.jsx(t.code,{children:`class`}),` и `,c.jsx(t.code,{children:`style`}),`. Если оба объекта содержат классы или стили, они объединяются в массив для предотвращения перезаписи. Другие свойства из второго объекта (`,c.jsx(t.code,{children:`value`}),`) перезапишут свойства в первом объекте (`,c.jsx(t.code,{children:`extra`}),`).`]}),`
`,c.jsx(t.h3,{id:`как-это-работает-механизм-слияния`,children:`Как это работает (Механизм слияния)`}),`
`,c.jsx(t.p,{children:`Функция принимает два объекта и возвращает новый объект, объединяя их свойства по следующим правилам:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обычные свойства:`}),` Свойства из второго объекта (`,c.jsx(t.code,{children:`value`}),`) заменяют свойства с таким же именем из первого объекта (`,c.jsx(t.code,{children:`extra`}),`). Это стандартное поведение оператора spread (`,c.jsx(t.code,{children:`...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Свойство `,c.jsx(t.code,{children:`class`}),`:`]}),` Если свойство `,c.jsx(t.code,{children:`class`}),` присутствует `,c.jsx(t.strong,{children:`только в одном`}),` из объектов, оно переносится как есть. Если же класс указан `,c.jsx(t.strong,{children:`в обоих`}),` объектах, функция не перезаписывает их, а объединяет в массив `,c.jsx(t.code,{children:`[extra.class, value.class]`}),`. Это позволяет сохранить все классы, переданные в компонент.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Свойство `,c.jsx(t.code,{children:`style`}),`:`]}),` Работает аналогично классам. Присутствие стилей в обоих объектах приведет к их объединению в массив `,c.jsx(t.code,{children:`[extra.style, value.style]`}),`, что необходимо для корректного применения всех стилей средствами Vue.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?: ItemList`}),` — Базовый объект свойств (например, свойства по умолчанию или внутренние).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ItemList`}),` — Объект свойств для объединения с базовым (например, пользовательские свойства).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ConstrBind<R>`}),` — Объединенный объект свойств.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toBind } from '@dxtmisha/functional'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};