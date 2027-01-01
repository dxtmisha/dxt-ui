import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginClean - Удаление неиспользуемых CSS-переменных`}),`
`,c.jsx(n.h1,{id:`класс-pluginclean`,children:`Класс PluginClean`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PluginClean`}),` удаляет `,c.jsx(n.strong,{children:`неиспользуемые CSS-переменные`}),` из собранных CSS-файлов. Переменная считается используемой, если её имя встречается где-либо кроме объявления, в том числе в JS-чанках и HTML.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginClean(bundle, keep?, remove?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bundle: Rolldown.OutputBundle`}),` — результат сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keep?: readonly PluginCleanMatch[]`}),` — имена, которые нужно сохранить.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: readonly PluginCleanMatch[]`}),` — имена, заданные для удаления.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — обрабатывает все CSS-ресурсы бандла.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginClean } from '@dxtmisha/constructor'

const cleanPlugin = {
  name: 'clean-variables',
  generateBundle(_options, bundle) {
    new PluginClean(bundle, [/^--d1-sys-/]).make()
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};