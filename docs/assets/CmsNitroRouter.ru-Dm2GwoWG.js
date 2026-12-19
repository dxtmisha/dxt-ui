import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsNitroRouter - Конструктор H3-роутера CMS`}),`
`,c.jsx(n.h1,{id:`класс-cmsnitrorouter`,children:`Класс CmsNitroRouter`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsNitroRouter`}),` — это `,c.jsx(n.strong,{children:`конструктор серверного роутера`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, расширяющий `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),`. Он регистрирует обработчики API CMS во внутреннем `,c.jsx(n.code,{children:`H3`}),`-подприложении (`,c.jsx(n.code,{children:`app`}),`), монтирует его на корневой `,c.jsx(n.code,{children:`H3`}),`-роутер (`,c.jsx(n.code,{children:`router`}),`) по нормализованному `,c.jsx(n.code,{children:`basePath`}),` и обеспечивает идемпотентную инициализацию через `,c.jsx(n.code,{children:`init()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Наследует `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`})]}),` — получает `,c.jsx(n.code,{children:`getBasePath()`}),` и `,c.jsx(n.code,{children:`getDisplayBasePath()`}),` с единой нормализацией слэшей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Монтирование подприложения`}),` — регистрирует относительные маршруты (`,c.jsx(n.code,{children:`/test`}),`) в `,c.jsx(n.code,{children:`app`}),` и монтирует их по `,c.jsx(n.code,{children:`basePath`}),` в `,c.jsx(n.code,{children:`router`}),` через `,c.jsx(n.code,{children:`H3.mount(...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идемпотентная инициализация`}),` — повторные вызовы `,c.jsx(n.code,{children:`init()`}),` возвращают уже настроенный `,c.jsx(n.code,{children:`H3`}),`-роутер без дублирования маршрутов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширяемые protected-методы`}),` — наследники могут переопределять `,c.jsx(n.code,{children:`registerRoutes()`}),` и `,c.jsx(n.code,{children:`mountRouter()`}),` с цепочкой `,c.jsx(n.code,{children:`return this`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsNitroRouter(options?: CmsNitroRuntimeConfig)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroRuntimeConfig`}),` — конфигурация роутера с необязательным префиксом `,c.jsx(n.code,{children:`basePath?: string | null`}),` (по умолчанию `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние-и-геттеры`,children:`Состояние и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInitialized(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`init()`}),` уже зарегистрировал маршруты и смонтировал подприложение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getApp(): H3`}),` — возвращает внутреннее `,c.jsx(n.code,{children:`H3`}),`-подприложение CMS до монтирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — возвращает нормализованный базовый префикс URL (`,c.jsx(n.code,{children:`''`}),` для корня `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — возвращает отображаемый базовый путь URL (`,c.jsx(n.code,{children:`'/'`}),` для корня `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRouter(): H3`}),` — возвращает корневой экземпляр `,c.jsx(n.code,{children:`H3`}),`-роутера.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`init`,children:c.jsx(n.code,{children:`init`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует API-маршруты CMS в `,c.jsx(n.code,{children:`app`}),`, монтирует `,c.jsx(n.code,{children:`app`}),` на `,c.jsx(n.code,{children:`router`}),` по `,c.jsx(n.code,{children:`basePath`}),` и возвращает корневой `,c.jsx(n.code,{children:`H3`}),`-роутер. Повторные вызовы возвращают уже инициализированный роутер без повторного монтирования.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`H3`}),` — настроенный корневой экземпляр `,c.jsx(n.code,{children:`H3`}),`-роутера.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroRouter } from '@dxtmisha/cms-nitro'

const router = new CmsNitroRouter({ basePath: '/api/cms' }).init()
const response = await router.request('/api/cms/test', { method: 'GET' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};