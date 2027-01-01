import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initPluginApiCache - Инициализация кэша API`}),`
`,c.jsx(t.h1,{id:`initpluginapicache`,children:c.jsx(t.code,{children:`initPluginApiCache`})}),`
`,c.jsxs(t.p,{children:[`Функция для настройки и инициализации системы кэширования API. Она использует встроенное хранилище Nitro (`,c.jsx(t.code,{children:`useStorage`}),`) для сохранения, получения и удаления элементов кэша. Также включает обработку ошибок через `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageKey: string`}),` (по умолчанию `,c.jsx(t.code,{children:`'Ui_ApiCache'`}),`) — Префикс ключа для хранилища Nitro.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheStepAgeClearOld?: number`}),` — Порог возраста кэша для автоматической очистки устаревших данных.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initPluginApiCache } from '@dxtmisha/nitro-basic/plugin'

initPluginApiCache('my-custom-cache', 3600)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};