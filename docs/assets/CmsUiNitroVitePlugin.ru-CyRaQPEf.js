import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsUiNitroVitePlugin - Vite-плагин CMS для Nitro`}),`
`,c.jsx(t.h1,{id:`класс-cmsuinitroviteplugin`,children:`Класс CmsUiNitroVitePlugin`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),` — это `,c.jsx(t.strong,{children:`класс интеграции со сборкой Vite / Nitro`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),`, расширяющий `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),`. Он формирует дескриптор Vite-плагина со встроенным хуком `,c.jsx(t.code,{children:`nitro.setup`}),`, который записывает `,c.jsx(t.code,{children:`runtimeConfig.cms`}),`, регистрирует единый catch-all обработчик `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/handler`}),` и runtime-плагин `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` без генерации кода строками.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Наследует `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`})]}),` — получает нормализацию и геттеры `,c.jsx(t.code,{children:`getBasePath()`}),` и `,c.jsx(t.code,{children:`getDisplayBasePath()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без строковой кодогенерации`}),` — подключает экспорт пакета `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/handler`}),` напрямую на маршрут `,c.jsx(t.code,{children:"${basePath}/**"}),` и добавляет `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` в `,c.jsx(t.code,{children:`nitro.options.plugins`}),` (отключается через `,c.jsx(t.code,{children:`plugin: false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Бережное обновление `,c.jsx(t.code,{children:`runtimeConfig.cms`})]}),` — сохраняет существующие поля в `,c.jsx(t.code,{children:`runtimeConfig.cms`}),` и устанавливает `,c.jsx(t.code,{children:`basePath`}),` и опциональные `,c.jsx(t.code,{children:`csrf`}),` / `,c.jsx(t.code,{children:`connectionString`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идемпотентная регистрация`}),` — не добавляет дублирующие обработчик и runtime-плагин при повторном вызове `,c.jsx(t.code,{children:`setup(nitro)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsUiNitroVitePlugin(options?: CmsNitroVitePluginOptions)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroVitePluginOptions`}),` — конфигурация плагина:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`basePath?: string | null`}),` — необязательный базовый префикс URL (по умолчанию `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`csrf?: boolean | CmsNitroCsrfOptions`}),` — необязательная настройка CSRF-защиты, передаваемая в `,c.jsx(t.code,{children:`runtimeConfig.cms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — необязательная строка подключения PostgreSQL (в runtime предпочтительнее `,c.jsx(t.code,{children:`DATABASE_URL`}),` или `,c.jsx(t.code,{children:`NITRO_CMS_CONNECTION_STRING`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`plugin?: boolean`}),` — автоматически регистрировать `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro/plugin`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — возвращает нормализованный базовый префикс URL (`,c.jsx(t.code,{children:`''`}),` для корня `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — возвращает отображаемый базовый путь URL (`,c.jsx(t.code,{children:`'/'`}),` для корня `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-плагина`,children:`Жизненный цикл плагина`}),`
`,c.jsx(t.h4,{id:`init`,children:c.jsx(t.code,{children:`init`})}),`
`,c.jsxs(t.p,{children:[`Создаёт и возвращает объект Vite-плагина (`,c.jsx(t.code,{children:`name: 'cms-ui-nitro-vite-plugin'`}),`) со встроенным хуком `,c.jsx(t.code,{children:`nitro.setup`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsNitroVitePlugin`}),` — готовый объект плагина для `,c.jsx(t.code,{children:`vite.config.ts`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const vitePlugin = new CmsUiNitroVitePlugin({ basePath: '/api/cms' }).init()
`})}),`
`,c.jsx(t.h4,{id:`setup`,children:c.jsx(t.code,{children:`setup`})}),`
`,c.jsxs(t.p,{children:[`Настраивает `,c.jsx(t.code,{children:`nitro.options.runtimeConfig.cms`}),`, регистрирует `,c.jsx(t.code,{children:"{ route: `${basePath}/**`, handler: '@dxtmisha/cms-nitro/handler' }"}),` в `,c.jsx(t.code,{children:`nitro.options.handlers`}),` и добавляет `,c.jsx(t.code,{children:`'@dxtmisha/cms-nitro/plugin'`}),` в `,c.jsx(t.code,{children:`nitro.options.plugins`}),` (если не передан `,c.jsx(t.code,{children:`plugin: false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: Nitro`}),` — экземпляр сборки Nitro.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const plugin = new CmsUiNitroVitePlugin({ basePath: '/cms' })
plugin.setup(nitro)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};