import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Functions/resolveCmsBasePath - Нормализация базового пути CMS`}),`
`,c.jsx(t.h1,{id:`resolvecmsbasepath`,children:c.jsx(t.code,{children:`resolveCmsBasePath`})}),`
`,c.jsxs(t.p,{children:[`Нормализует базовый префикс URL для API-маршрутов CMS. Обеспечивает `,c.jsx(t.strong,{children:`единый формат префикса с одним ведущим слэшем`}),` без завершающих слэшей и дублирующихся слэшей в начале, а для корневого пути (`,c.jsx(t.code,{children:`/`}),`) возвращает пустую строку, чтобы при склейке маршрутов вида `,c.jsx(t.code,{children:"`${basePath}/test`"}),` или `,c.jsx(t.code,{children:"`${basePath}/**`"}),` не возникали двойные слэши.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Значение по умолчанию`}),`: если `,c.jsx(t.code,{children:`basePath`}),` равен `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, не является строкой или состоит только из пробелов, возвращает `,c.jsx(t.code,{children:`'/api/cms'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Линейная очистка слэшей`}),`: разбивает строку по `,c.jsx(t.code,{children:`'/'`}),` и отбрасывает пустые сегменты (`,c.jsx(t.code,{children:`trimmed.split('/').filter(Boolean)`}),`) за $O(n)$ без регулярных выражений, убирая дублирующиеся и крайние слэши (`,c.jsx(t.code,{children:`///api//cms///`}),` -> `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка корня`}),`: если строка состоит только из слэшей (`,c.jsx(t.code,{children:`'/'`}),`, `,c.jsx(t.code,{children:`'///'`}),`), возвращает `,c.jsx(t.code,{children:`''`}),` (пустую строку), чтобы шаблоны вроде `,c.jsx(t.code,{children:"${basePath}/**"}),` давали `,c.jsx(t.code,{children:`'/**'`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`basePath?: string | null`}),` — исходный базовый префикс URL для нормализации (при отсутствии, `,c.jsx(t.code,{children:`null`}),` или пустой строке используется `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — нормализованный префикс пути, начинающийся с `,c.jsx(t.code,{children:`'/'`}),` и не имеющий завершающих слэшей, либо `,c.jsx(t.code,{children:`''`}),` для корневого пути `,c.jsx(t.code,{children:`'/'`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resolveCmsBasePath } from '@dxtmisha/cms-nitro'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};