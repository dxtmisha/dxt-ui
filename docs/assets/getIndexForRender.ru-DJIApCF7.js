import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/getIndexForRender - Генерация ключа для рендеринга`}),`
`,c.jsx(n.h1,{id:`getindexforrender`,children:c.jsx(n.code,{children:`getIndexForRender`})}),`
`,c.jsxs(n.p,{children:[`Формирует составной ключ (`,c.jsx(n.code,{children:`key`}),`) компонента из его имени, индексов и id. Идентификаторы добавляются через точку; CSS-классы игнорируются.`]}),`
`,c.jsx(n.h3,{id:`параметры`,children:`Параметры:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: unknown`}),` — Имя или тег компонента (база ключа).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T`}),` — Свойства компонента (используются для извлечения `,c.jsx(n.code,{children:`index`}),` и `,c.jsx(n.code,{children:`id`}),`; `,c.jsx(n.code,{children:`class`}),` не влияет на ключ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — Необязательный внешний индекс.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`возвращает`,children:`Возвращает:`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | undefined`}),` — Сгенерированный составной ключ или `,c.jsx(n.code,{children:`undefined`}),`, если ключ не может быть сгенерирован.`]}),`
`,c.jsx(n.h3,{id:`примеры-генерации`,children:`Примеры генерации:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getIndexForRender } from '@dxtmisha/functional'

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
`,c.jsx(n.h3,{id:`логика-сборки-ключа`,children:`Логика сборки ключа`}),`
`,c.jsx(n.p,{children:`Ключ собирается по цепочке:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`name`})}),` (если `,c.jsx(n.code,{children:`name`}),` является строкой, без точки в начале)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .index`}),` (если передан аргумент `,c.jsx(n.code,{children:`index`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .props.index`}),` (если есть в свойствах и является строкой)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .props.id`}),` (если есть в свойствах)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`CSS-классы и стили не участвуют в формировании ключа. Изменение оформления должно сохранять идентичность узла, фокус и состояние компонента. Для соседних элементов списка передавайте разные стабильные идентификаторы через `,c.jsx(n.code,{children:`props.key`}),`, `,c.jsx(n.code,{children:`index`}),` или `,c.jsx(n.code,{children:`props.id`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};