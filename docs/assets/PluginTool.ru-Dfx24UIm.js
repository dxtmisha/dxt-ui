import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginTool - Проверки типов файлов плагина`}),`
`,c.jsx(t.h1,{id:`класс-plugintool`,children:`Класс PluginTool`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PluginTool`}),` — `,c.jsx(t.strong,{children:`статическая утилита`}),`, определяющая типы файлов и режим сборки в Vite-плагине.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVue / isScss / isCss / isJs(id: string): boolean`}),` — тип пользовательского файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSrc(id: string): boolean`}),` — исходный файл вне `,c.jsx(t.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDev(mode: string): boolean`}),` — режим разработки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginTool } from '@dxtmisha/constructor'

PluginTool.isVue('/project/src/App.vue') // true
PluginTool.isDev('development') // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};