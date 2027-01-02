import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsNitroRouter - Конструктор H3-роутера CMS`}),`
`,c.jsx(t.h1,{id:`класс-cmsnitrorouter`,children:`Класс CmsNitroRouter`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsNitroRouter`}),` — это `,c.jsx(t.strong,{children:`конструктор серверного роутера`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, расширяющий `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),`. Он регистрирует обработчики API CMS во внутреннем `,c.jsx(t.code,{children:`H3`}),`-подприложении (`,c.jsx(t.code,{children:`app`}),`), монтирует его на корневой `,c.jsx(t.code,{children:`H3`}),`-роутер (`,c.jsx(t.code,{children:`router`}),`) по нормализованному `,c.jsx(t.code,{children:`basePath`}),` и обеспечивает идемпотентную инициализацию через `,c.jsx(t.code,{children:`init()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Наследует `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`})]}),` — получает `,c.jsx(t.code,{children:`getBasePath()`}),` и `,c.jsx(t.code,{children:`getDisplayBasePath()`}),` с единой нормализацией слэшей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Монтирование подприложения`}),` — регистрирует относительные маршруты (`,c.jsx(t.code,{children:`/test`}),`) в `,c.jsx(t.code,{children:`app`}),` и монтирует их по `,c.jsx(t.code,{children:`basePath`}),` в `,c.jsx(t.code,{children:`router`}),` через `,c.jsx(t.code,{children:`H3.mount(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идемпотентная инициализация`}),` — повторные вызовы `,c.jsx(t.code,{children:`init()`}),` возвращают уже настроенный `,c.jsx(t.code,{children:`H3`}),`-роутер без дублирования маршрутов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширяемые protected-методы`}),` — наследники могут переопределять `,c.jsx(t.code,{children:`registerRoutes()`}),` и `,c.jsx(t.code,{children:`mountRouter()`}),` с цепочкой `,c.jsx(t.code,{children:`return this`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsNitroRouter(options?: CmsNitroRuntimeConfig)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroRuntimeConfig`}),` — конфигурация роутера с необязательным префиксом `,c.jsx(t.code,{children:`basePath?: string | null`}),` (по умолчанию `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние-и-геттеры`,children:`Состояние и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInitialized(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`init()`}),` уже зарегистрировал маршруты и смонтировал подприложение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getApp(): H3`}),` — возвращает внутреннее `,c.jsx(t.code,{children:`H3`}),`-подприложение CMS до монтирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — возвращает нормализованный базовый префикс URL (`,c.jsx(t.code,{children:`''`}),` для корня `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — возвращает отображаемый базовый путь URL (`,c.jsx(t.code,{children:`'/'`}),` для корня `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRouter(): H3`}),` — возвращает корневой экземпляр `,c.jsx(t.code,{children:`H3`}),`-роутера.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`init`,children:c.jsx(t.code,{children:`init`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует API-маршруты CMS в `,c.jsx(t.code,{children:`app`}),`, монтирует `,c.jsx(t.code,{children:`app`}),` на `,c.jsx(t.code,{children:`router`}),` по `,c.jsx(t.code,{children:`basePath`}),` и возвращает корневой `,c.jsx(t.code,{children:`H3`}),`-роутер. Повторные вызовы возвращают уже инициализированный роутер без повторного монтирования.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`H3`}),` — настроенный корневой экземпляр `,c.jsx(t.code,{children:`H3`}),`-роутера.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroRouter } from '@dxtmisha/cms-nitro'

const router = new CmsNitroRouter({ basePath: '/api/cms' }).init()
const response = await router.request('/api/cms/test', { method: 'GET' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};