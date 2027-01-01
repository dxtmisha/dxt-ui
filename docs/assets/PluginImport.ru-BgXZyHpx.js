import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginImport - Импорт стилей во входной файл`}),`
`,c.jsx(r.h1,{id:`класс-pluginimport`,children:`Класс PluginImport`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`PluginImport`}),` `,c.jsx(r.strong,{children:`добавляет импорт стилей пакета`}),` во входной файл.`]}),`
`,c.jsx(r.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(r.p,{children:c.jsx(r.code,{children:`new PluginImport(packageName, code)`})}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`importStyle(): this`}),` — добавляет в начало импорт `,c.jsx(r.code,{children:`style.css`}),`, если его ещё нет.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`get(): string`}),` — итоговое содержимое.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PluginImport } from '@dxtmisha/constructor'

const code = new PluginImport('@dxtmisha/d1', "console.log('start')").importStyle().get()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};