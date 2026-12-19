import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Functions/initPluginApiCache - Инициализация кэша API`}),`
`,c.jsx(n.h1,{id:`initpluginapicache`,children:c.jsx(n.code,{children:`initPluginApiCache`})}),`
`,c.jsxs(n.p,{children:[`Функция для настройки и инициализации системы кэширования API. Она использует встроенное хранилище Nitro (`,c.jsx(n.code,{children:`useStorage`}),`) для сохранения, получения и удаления элементов кэша. Также включает обработку ошибок через `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageKey: string`}),` (по умолчанию `,c.jsx(n.code,{children:`'Ui_ApiCache'`}),`) — Префикс ключа для хранилища Nitro.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheStepAgeClearOld?: number`}),` — Порог возраста кэша для автоматической очистки устаревших данных.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initPluginApiCache } from '@dxtmisha/nitro-basic/plugin'

initPluginApiCache('my-custom-cache', 3600)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};