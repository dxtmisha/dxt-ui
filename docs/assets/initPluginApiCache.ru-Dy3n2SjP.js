import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initPluginApiCache - Инициализация кэша API`}),`
`,c.jsx(r.h1,{id:`initpluginapicache`,children:c.jsx(r.code,{children:`initPluginApiCache`})}),`
`,c.jsxs(r.p,{children:[`Функция для настройки и инициализации системы кэширования API. Она использует встроенное хранилище Nitro (`,c.jsx(r.code,{children:`useStorage`}),`) для сохранения, получения и удаления элементов кэша. Также включает обработку ошибок через `,c.jsx(r.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`storageKey: string`}),` (по умолчанию `,c.jsx(r.code,{children:`'Ui_ApiCache'`}),`) — Префикс ключа для хранилища Nitro.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cacheStepAgeClearOld?: number`}),` — Порог возраста кэша для автоматической очистки устаревших данных.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initPluginApiCache } from '@dxtmisha/nitro-basic/plugin'

initPluginApiCache('my-custom-cache', 3600)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};