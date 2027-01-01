import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/toPathStandardSep - Преобразование разделителей пути`}),`
`,c.jsx(t.h1,{id:`topathstandardsep`,children:c.jsx(t.code,{children:`toPathStandardSep`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`toPathStandardSep`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Функция преобразует прямые слеши в строке пути в стандартный разделитель пути текущей операционной системы.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — входная строка пути.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — путь со стандартными разделителями.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция использует регулярное выражение для поиска всех прямых слешей (`,c.jsx(t.code,{children:`/`}),`) во входной строке и заменяет их платформенно-зависимым разделителем (`,c.jsx(t.code,{children:`path.sep`}),`).`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// В Windows:
toPathStandardSep('src/components/button') // 'src\\\\components\\\\button'

// В Unix/macOS:
toPathStandardSep('src/components/button') // 'src/components/button'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};