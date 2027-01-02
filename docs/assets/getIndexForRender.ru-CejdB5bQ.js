import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getIndexForRender - Генерация ключа для рендеринга`}),`
`,c.jsx(t.h1,{id:`getindexforrender`,children:c.jsx(t.code,{children:`getIndexForRender`})}),`
`,c.jsxs(t.p,{children:[`Формирует составной ключ (`,c.jsx(t.code,{children:`key`}),`) компонента из его имени, индексов и id. Идентификаторы добавляются через точку; CSS-классы игнорируются.`]}),`
`,c.jsx(t.h3,{id:`параметры`,children:`Параметры:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: unknown`}),` — Имя или тег компонента (база ключа).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T`}),` — Свойства компонента (используются для извлечения `,c.jsx(t.code,{children:`index`}),` и `,c.jsx(t.code,{children:`id`}),`; `,c.jsx(t.code,{children:`class`}),` не влияет на ключ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — Необязательный внешний индекс.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`возвращает`,children:`Возвращает:`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | undefined`}),` — Сгенерированный составной ключ или `,c.jsx(t.code,{children:`undefined`}),`, если ключ не может быть сгенерирован.`]}),`
`,c.jsx(t.h3,{id:`примеры-генерации`,children:`Примеры генерации:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getIndexForRender } from '@dxtmisha/functional'

// 1. Только имя
getIndexForRender('li') 
// => 'li'

// 2. Имя + внешний индекс
getIndexForRender('div', {}, 'row-1') 
// => 'div.row-1'

// 3. Имя + индекс из props + id (класс игнорируется)
getIndexForRender('button', { 
  index: 'primary', 
  class: 'btn-large', 
  id: 'submit-01' 
}) 
// => 'button.primary.submit-01'

// 4. Полный набор (внешний аргумент + всё из props)
getIndexForRender('span', { 
  index: 'p-idx', 
  class: 'text-red', 
  id: 'id-99' 
}, 'arg-idx') 
// => 'span.arg-idx.p-idx.id-99'

// 5. Пустой случай
getIndexForRender(undefined)
// => undefined
`})}),`
`,c.jsx(t.h3,{id:`логика-сборки-ключа`,children:`Логика сборки ключа`}),`
`,c.jsx(t.p,{children:`Ключ собирается по цепочке:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`name`})}),` (если `,c.jsx(t.code,{children:`name`}),` является строкой, без точки в начале)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .index`}),` (если передан аргумент `,c.jsx(t.code,{children:`index`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .props.index`}),` (если есть в свойствах и является строкой)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .props.id`}),` (если есть в свойствах)`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`CSS-классы и стили не участвуют в формировании ключа. Изменение оформления должно сохранять идентичность узла, фокус и состояние компонента. Для соседних элементов списка передавайте разные стабильные идентификаторы через `,c.jsx(t.code,{children:`props.key`}),`, `,c.jsx(t.code,{children:`index`}),` или `,c.jsx(t.code,{children:`props.id`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};