import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginTool - Проверки типов файлов плагина`}),`
`,c.jsx(r.h1,{id:`класс-plugintool`,children:`Класс PluginTool`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`PluginTool`}),` — `,c.jsx(r.strong,{children:`статическая утилита`}),`, определяющая типы файлов и режим сборки в Vite-плагине.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isVue / isScss / isCss / isJs(id: string): boolean`}),` — тип пользовательского файла.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isSrc(id: string): boolean`}),` — исходный файл вне `,c.jsx(r.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isDev(mode: string): boolean`}),` — режим разработки.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginTool } from '@dxtmisha/constructor'

PluginTool.isVue('/project/src/App.vue') // true
PluginTool.isDev('development') // true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};