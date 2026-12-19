import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useHashRef - Работа с Hash`}),`
`,c.jsx(n.h1,{id:`usehashref`,children:c.jsx(n.code,{children:`useHashRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для работы с хэшем URL (часть после `,c.jsx(n.code,{children:`#`}),`). Позволяет создавать реактивные переменные, которые автоматически синхронизируются с определенным ключом в хэше.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название ключа в хэше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — Значение по умолчанию, если ключ отсутствует в хэше.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Реактивную ссылку на значение в хэше.`}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useHashRef } from '@dxtmisha/functional'

// Создание ссылки на значение 'step' в хэше URL
const step = useHashRef('step', '1')

// Обновление значения (автоматически обновляет URL: #step=2)
step.value = '2'

// При изменении хэша пользователем вручную или через браузер, 
// значение step.value обновится автоматически.
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};