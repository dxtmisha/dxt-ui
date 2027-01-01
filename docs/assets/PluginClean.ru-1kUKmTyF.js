import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginClean - Удаление неиспользуемых CSS-переменных`}),`
`,c.jsx(t.h1,{id:`класс-pluginclean`,children:`Класс PluginClean`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PluginClean`}),` удаляет `,c.jsx(t.strong,{children:`неиспользуемые CSS-переменные`}),` из собранных CSS-файлов. Переменная считается используемой, если её имя встречается где-либо кроме объявления, в том числе в JS-чанках и HTML.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginClean(bundle, keep?, remove?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bundle: Rolldown.OutputBundle`}),` — результат сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keep?: readonly PluginCleanMatch[]`}),` — имена, которые нужно сохранить.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: readonly PluginCleanMatch[]`}),` — имена, заданные для удаления.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — обрабатывает все CSS-ресурсы бандла.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginClean } from '@dxtmisha/constructor'

const cleanPlugin = {
  name: 'clean-variables',
  generateBundle(_options, bundle) {
    new PluginClean(bundle, [/^--d1-sys-/]).make()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};