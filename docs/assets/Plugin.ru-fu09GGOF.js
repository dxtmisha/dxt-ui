import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/Plugin - Vite-плагин дизайн-системы`}),`
`,c.jsx(n.h1,{id:`класс-plugin`,children:`Класс Plugin`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Plugin`}),` — `,c.jsx(n.strong,{children:`основа Vite-плагина`}),`, автоматизирующего импорт компонентов, подстановку стилевых токенов и source map дизайн-системы. Также экспортируется из `,c.jsx(n.code,{children:`@dxtmisha/constructor/plugin`}),`.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new Plugin(design, packageName, componentsReg, styleVarsReg, componentsList, name?, options?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — название дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageName: string`}),` — имя пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsReg: RegExp`}),` — находит компоненты в коде.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleVarsReg: RegExp`}),` — находит стилевые переменные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsList: PluginComponentImports`}),` — компоненты, доступные для импорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — имя плагина, по умолчанию `,c.jsx(n.code,{children:`'vite-plugin-design-ui'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: PluginOptions`}),` — `,c.jsx(n.code,{children:`style`}),`, `,c.jsx(n.code,{children:`styleNamespace`}),`, `,c.jsx(n.code,{children:`styleMain`}),`, `,c.jsx(n.code,{children:`styleClean`}),`, `,c.jsx(n.code,{children:`styleCleanKeep`}),`, `,c.jsx(n.code,{children:`styleCleanRemove`}),`, `,c.jsx(n.code,{children:`component`}),`, `,c.jsx(n.code,{children:`map`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): VitePlugin`}),` — возвращает Vite-плагин.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Plugin } from '@dxtmisha/constructor/plugin'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};