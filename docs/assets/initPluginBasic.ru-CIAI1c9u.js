import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Functions/initPluginBasic - Инициализация базового плагина Nitro`}),`
`,c.jsx(n.h1,{id:`initpluginbasic`,children:c.jsx(n.code,{children:`initPluginBasic`})}),`
`,c.jsx(n.p,{children:`Функция инициализации базовых возможностей для Nitro-приложения. В настоящее время она в основном отвечает за настройку кэша API, используя переданную конфигурацию.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_?: NitroApp`}),` — Экземпляр приложения Nitro (опционально).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: NitroAppBasicConfig`}),` — Объект конфигурации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`nitroappbasicconfig`,children:`NitroAppBasicConfig`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: object`}),` — Настройки API.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheStorageKey: string`}),` — префикс ключа, который будет использоваться в хранилище Nitro для кэша (по умолчанию `,c.jsx(n.code,{children:`Ui_ApiCache`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheStepAgeClearOld: number`}),` — порог возраста кэша, после которого старые записи будут удалены.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default defineNitroPlugin((nitroApp) => {
  initPluginBasic(nitroApp, {
    api: {
      cacheStorageKey: 'my_app_cache',
      cacheStepAgeClearOld: 3600000 // 1 час
    }
  })
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};