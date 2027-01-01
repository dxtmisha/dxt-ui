import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useStorageRef - Управление локальным хранилищем`}),`
`,c.jsx(n.h1,{id:`usestorageref`,children:c.jsx(n.code,{children:`useStorageRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для управления реактивными данными в `,c.jsx(n.code,{children:`localStorage`}),` с автоматической синхронизацией между разными вкладками/окнами. Использует паттерн singleton.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — название ключа в `,c.jsx(n.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — значение по умолчанию, если в хранилище ничего не найдено.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: number`}),` — время кэширования в секундах.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Ref<T | undefined>`}),` — реактивная ссылка на значение в локальном хранилище.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

const settings = useStorageRef('app-settings', { theme: 'dark' })

// Обновления здесь синхронизируются с localStorage и другими открытыми вкладками
settings.value.theme = 'light'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};