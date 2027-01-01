import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/Plugin - Vite-плагин дизайн-системы`}),`
`,c.jsx(t.h1,{id:`класс-plugin`,children:`Класс Plugin`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Plugin`}),` — `,c.jsx(t.strong,{children:`основа Vite-плагина`}),`, автоматизирующего импорт компонентов, подстановку стилевых токенов и source map дизайн-системы. Также экспортируется из `,c.jsx(t.code,{children:`@dxtmisha/constructor/plugin`}),`.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new Plugin(design, packageName, componentsReg, styleVarsReg, componentsList, name?, options?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — имя пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsReg: RegExp`}),` — находит компоненты в коде.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleVarsReg: RegExp`}),` — находит стилевые переменные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsList: PluginComponentImports`}),` — компоненты, доступные для импорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — имя плагина, по умолчанию `,c.jsx(t.code,{children:`'vite-plugin-design-ui'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: PluginOptions`}),` — `,c.jsx(t.code,{children:`style`}),`, `,c.jsx(t.code,{children:`styleNamespace`}),`, `,c.jsx(t.code,{children:`styleMain`}),`, `,c.jsx(t.code,{children:`styleClean`}),`, `,c.jsx(t.code,{children:`styleCleanKeep`}),`, `,c.jsx(t.code,{children:`styleCleanRemove`}),`, `,c.jsx(t.code,{children:`component`}),`, `,c.jsx(t.code,{children:`map`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): VitePlugin`}),` — возвращает Vite-плагин.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Plugin } from '@dxtmisha/constructor/plugin'

const plugin = new Plugin(
  'd1',
  '@dxtmisha/d1',
  componentsReg,
  styleVarsReg,
  componentsList,
  'vite-plugin-d1',
  { styleClean: true }
)

export default { plugins: [plugin.init()] }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};