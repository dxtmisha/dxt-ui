import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useQueryRef - Работа с Query`}),`
`,c.jsx(r.h1,{id:`usequeryref`,children:c.jsx(r.code,{children:`useQueryRef`})}),`
`,c.jsx(r.p,{children:`Composable для работы с query-параметрами URL (GET-параметры). Позволяет создавать реактивные переменные, которые автоматически синхронизируются с определенным ключом в строке запроса.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`name: string`}),` — Название ключа в query-параметрах.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`defaultValue?: T | (() => T)`}),` — Значение по умолчанию, если ключ отсутствует в query-параметрах.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Возвращает (`,c.jsx(r.code,{children:`ShallowRef<T>`}),`):`]})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsx(r.li,{children:`Реактивную ссылку на значение в query-параметрах.`}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useQueryRef } from '@dxtmisha/functional'

// Создание ссылки на значение 'step' в query-параметрах URL
const step = useQueryRef('step', '1')

// Обновление значения (автоматически обновляет URL: ?step=2)
step.value = '2'

// При изменении query-параметра пользователем вручную или через историю браузера,
// значение step.value обновится автоматически.
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};