import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initPluginBasic - Инициализация базового плагина Nitro`}),`
`,c.jsx(t.h1,{id:`initpluginbasic`,children:c.jsx(t.code,{children:`initPluginBasic`})}),`
`,c.jsx(t.p,{children:`Функция инициализации базовых возможностей для Nitro-приложения. В настоящее время она в основном отвечает за настройку кэша API, используя переданную конфигурацию.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_?: NitroApp`}),` — Экземпляр приложения Nitro (опционально).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: NitroAppBasicConfig`}),` — Объект конфигурации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`nitroappbasicconfig`,children:`NitroAppBasicConfig`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: object`}),` — Настройки API.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheStorageKey: string`}),` — префикс ключа, который будет использоваться в хранилище Nitro для кэша (по умолчанию `,c.jsx(t.code,{children:`Ui_ApiCache`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheStepAgeClearOld: number`}),` — порог возраста кэша, после которого старые записи будут удалены.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default defineNitroPlugin((nitroApp) => {
  initPluginBasic(nitroApp, {
    api: {
      cacheStorageKey: 'my_app_cache',
      cacheStepAgeClearOld: 3600000 // 1 час
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};