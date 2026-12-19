import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Functions/resolveCmsBasePath - Нормализация базового пути CMS`}),`
`,c.jsx(n.h1,{id:`resolvecmsbasepath`,children:c.jsx(n.code,{children:`resolveCmsBasePath`})}),`
`,c.jsxs(n.p,{children:[`Нормализует базовый префикс URL для API-маршрутов CMS. Обеспечивает `,c.jsx(n.strong,{children:`единый формат префикса с одним ведущим слэшем`}),` без завершающих слэшей и дублирующихся слэшей в начале, а для корневого пути (`,c.jsx(n.code,{children:`/`}),`) возвращает пустую строку, чтобы при склейке маршрутов вида `,c.jsx(n.code,{children:"`${basePath}/test`"}),` или `,c.jsx(n.code,{children:"`${basePath}/**`"}),` не возникали двойные слэши.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Значение по умолчанию`}),`: если `,c.jsx(n.code,{children:`basePath`}),` равен `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, не является строкой или состоит только из пробелов, возвращает `,c.jsx(n.code,{children:`'/api/cms'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Линейная очистка слэшей`}),`: разбивает строку по `,c.jsx(n.code,{children:`'/'`}),` и отбрасывает пустые сегменты (`,c.jsx(n.code,{children:`trimmed.split('/').filter(Boolean)`}),`) за $O(n)$ без регулярных выражений, убирая дублирующиеся и крайние слэши (`,c.jsx(n.code,{children:`///api//cms///`}),` -> `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка корня`}),`: если строка состоит только из слэшей (`,c.jsx(n.code,{children:`'/'`}),`, `,c.jsx(n.code,{children:`'///'`}),`), возвращает `,c.jsx(n.code,{children:`''`}),` (пустую строку), чтобы шаблоны вроде `,c.jsx(n.code,{children:"${basePath}/**"}),` давали `,c.jsx(n.code,{children:`'/**'`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`basePath?: string | null`}),` — исходный базовый префикс URL для нормализации (при отсутствии, `,c.jsx(n.code,{children:`null`}),` или пустой строке используется `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — нормализованный префикс пути, начинающийся с `,c.jsx(n.code,{children:`'/'`}),` и не имеющий завершающих слэшей, либо `,c.jsx(n.code,{children:`''`}),` для корневого пути `,c.jsx(n.code,{children:`'/'`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsBasePath } from '@dxtmisha/cms-nitro'

// Значение по умолчанию
resolveCmsBasePath() // '/api/cms'
resolveCmsBasePath(null) // '/api/cms'
resolveCmsBasePath('   ') // '/api/cms'

// Нормализация начальных и завершающих слэшей
resolveCmsBasePath('/api/cms/') // '/api/cms'
resolveCmsBasePath('  custom/cms///  ') // '/custom/cms'
resolveCmsBasePath('///v1/cms///') // '/v1/cms'

// Корневой путь для безопасной склейки маршрутов
resolveCmsBasePath('/') // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};