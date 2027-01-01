import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesConstructor - Поиск корня проекта`}),`
`,c.jsx(t.h1,{id:`класс-propertiesconstructor`,children:`Класс PropertiesConstructor`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesConstructor`}),` — `,c.jsx(t.strong,{children:`статическая утилита`}),` для путей пакетов конструкторов: находит корень проекта, содержащий модули `,c.jsx(t.code,{children:`@dxtmisha`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — поднимается от `,c.jsx(t.code,{children:`rootProject`}),` (по умолчанию текущий корень) не более чем на `,c.jsx(t.code,{children:`maxDepth`}),` уровней (`,c.jsx(t.code,{children:`10`}),`) и возвращает найденный путь.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertiesConstructor } from '@dxtmisha/scripts'

const root = PropertiesConstructor.getRootProject()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};