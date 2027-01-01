import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginData - Данные дизайн-системы для плагина`}),`
`,c.jsx(n.h1,{id:`класс-plugindata`,children:`Класс PluginData`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PluginData`}),` хранит `,c.jsx(n.strong,{children:`метаданные дизайн-системы`}),` для Vite-плагина: названия, регулярные выражения и список компонентов.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginData(design, packageName, componentsReg, styleVarsReg, componentsList)`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasComponent(code) / hasVars(code): boolean`}),` — используются ли в коде компоненты или переменные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponents(code): PluginComponentImports`}),` — используемые, но ещё не импортированные компоненты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesign() / getPackageName(): string`}),` — названия.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyleModification() / getStyleVarsReg()`}),` — карта замен стилей и выражение переменных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginData } from '@dxtmisha/constructor'

const data = new PluginData('d1', '@dxtmisha/d1', componentsReg, styleVarsReg, componentsList)

data.getDesign() // 'd1'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};