import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Functions/toPathStandardSep - Преобразование разделителей пути`}),`
`,c.jsx(n.h1,{id:`topathstandardsep`,children:c.jsx(n.code,{children:`toPathStandardSep`})}),`
`,c.jsx(n.p,{children:`Функция преобразует прямые слеши в строке пути в стандартный разделитель пути текущей операционной системы.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — входная строка пути.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — путь со стандартными разделителями.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция использует регулярное выражение для поиска всех прямых слешей (`,c.jsx(n.code,{children:`/`}),`) во входной строке и заменяет их платформенно-зависимым разделителем (`,c.jsx(n.code,{children:`path.sep`}),`).`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toPathStandardSep } from '@dxtmisha/scripts'

// В Windows:
toPathStandardSep('src/components/button') // 'src\\\\components\\\\button'

// В Unix/macOS:
toPathStandardSep('src/components/button') // 'src/components/button'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};