import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginImport - Импорт стилей во входной файл`}),`
`,c.jsx(t.h1,{id:`класс-pluginimport`,children:`Класс PluginImport`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PluginImport`}),` `,c.jsx(t.strong,{children:`добавляет импорт стилей пакета`}),` во входной файл.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginImport(packageName, code)`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`importStyle(): this`}),` — добавляет в начало импорт `,c.jsx(t.code,{children:`style.css`}),`, если его ещё нет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — итоговое содержимое.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginImport } from '@dxtmisha/constructor'

const code = new PluginImport('@dxtmisha/d1', "console.log('start')").importStyle().get()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};