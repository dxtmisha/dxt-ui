import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-nitro/Classes/CmsUiNitroVitePlugin - Vite-плагин CMS для Nitro`}),`
`,c.jsx(n.h1,{id:`класс-cmsuinitroviteplugin`,children:`Класс CmsUiNitroVitePlugin`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),` — это `,c.jsx(n.strong,{children:`класс интеграции со сборкой Vite / Nitro`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),`, расширяющий `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),`. Он формирует дескриптор Vite-плагина со встроенным хуком `,c.jsx(n.code,{children:`nitro.setup`}),`, который записывает `,c.jsx(n.code,{children:`runtimeConfig.cms`}),`, регистрирует единый catch-all обработчик `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/handler`}),` и runtime-плагин `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` без генерации кода строками.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Наследует `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`})]}),` — получает нормализацию и геттеры `,c.jsx(n.code,{children:`getBasePath()`}),` и `,c.jsx(n.code,{children:`getDisplayBasePath()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без строковой кодогенерации`}),` — подключает экспорт пакета `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/handler`}),` напрямую на маршрут `,c.jsx(n.code,{children:"${basePath}/**"}),` и добавляет `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` в `,c.jsx(n.code,{children:`nitro.options.plugins`}),` (отключается через `,c.jsx(n.code,{children:`plugin: false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Бережное обновление `,c.jsx(n.code,{children:`runtimeConfig.cms`})]}),` — сохраняет существующие поля в `,c.jsx(n.code,{children:`runtimeConfig.cms`}),` и устанавливает `,c.jsx(n.code,{children:`basePath`}),` и опциональные `,c.jsx(n.code,{children:`csrf`}),` / `,c.jsx(n.code,{children:`connectionString`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идемпотентная регистрация`}),` — не добавляет дублирующие обработчик и runtime-плагин при повторном вызове `,c.jsx(n.code,{children:`setup(nitro)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsUiNitroVitePlugin(options?: CmsNitroVitePluginOptions)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroVitePluginOptions`}),` — конфигурация плагина:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`basePath?: string | null`}),` — необязательный базовый префикс URL (по умолчанию `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`csrf?: boolean | CmsNitroCsrfOptions`}),` — необязательная настройка CSRF-защиты, передаваемая в `,c.jsx(n.code,{children:`runtimeConfig.cms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — необязательная строка подключения PostgreSQL (в runtime предпочтительнее `,c.jsx(n.code,{children:`DATABASE_URL`}),` или `,c.jsx(n.code,{children:`NITRO_CMS_CONNECTION_STRING`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`plugin?: boolean`}),` — автоматически регистрировать `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro/plugin`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — возвращает нормализованный базовый префикс URL (`,c.jsx(n.code,{children:`''`}),` для корня `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — возвращает отображаемый базовый путь URL (`,c.jsx(n.code,{children:`'/'`}),` для корня `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-плагина`,children:`Жизненный цикл плагина`}),`
`,c.jsx(n.h4,{id:`init`,children:c.jsx(n.code,{children:`init`})}),`
`,c.jsxs(n.p,{children:[`Создаёт и возвращает объект Vite-плагина (`,c.jsx(n.code,{children:`name: 'cms-ui-nitro-vite-plugin'`}),`) со встроенным хуком `,c.jsx(n.code,{children:`nitro.setup`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsNitroVitePlugin`}),` — готовый объект плагина для `,c.jsx(n.code,{children:`vite.config.ts`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const vitePlugin = new CmsUiNitroVitePlugin({ basePath: '/api/cms' }).init()
`})}),`
`,c.jsx(n.h4,{id:`setup`,children:c.jsx(n.code,{children:`setup`})}),`
`,c.jsxs(n.p,{children:[`Настраивает `,c.jsx(n.code,{children:`nitro.options.runtimeConfig.cms`}),`, регистрирует `,c.jsx(n.code,{children:`{ route: `}),`$`,basePath,`/**`,c.jsx(n.code,{children:`, handler: '@dxtmisha/cms-nitro/handler' }`}),` в `,c.jsx(n.code,{children:`nitro.options.handlers`}),` и добавляет `,c.jsx(n.code,{children:`'@dxtmisha/cms-nitro/plugin'`}),` в `,c.jsx(n.code,{children:`nitro.options.plugins`}),` (если не передан `,c.jsx(n.code,{children:`plugin: false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: Nitro`}),` — экземпляр сборки Nitro.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

const plugin = new CmsUiNitroVitePlugin({ basePath: '/cms' })
plugin.setup(nitro)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};