import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginData - Данные дизайн-системы для плагина`}),`
`,c.jsx(t.h1,{id:`класс-plugindata`,children:`Класс PluginData`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PluginData`}),` хранит `,c.jsx(t.strong,{children:`метаданные дизайн-системы`}),` для Vite-плагина: названия, регулярные выражения и список компонентов.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginData(design, packageName, componentsReg, styleVarsReg, componentsList)`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasComponent(code) / hasVars(code): boolean`}),` — используются ли в коде компоненты или переменные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponents(code): PluginComponentImports`}),` — используемые, но ещё не импортированные компоненты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesign() / getPackageName(): string`}),` — названия.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyleModification() / getStyleVarsReg()`}),` — карта замен стилей и выражение переменных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginData } from '@dxtmisha/constructor'

const data = new PluginData('d1', '@dxtmisha/d1', componentsReg, styleVarsReg, componentsList)

data.getDesign() // 'd1'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};