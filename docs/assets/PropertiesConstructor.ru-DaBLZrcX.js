import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesConstructor - Поиск корня проекта`}),`
`,c.jsx(r.h1,{id:`класс-propertiesconstructor`,children:`Класс PropertiesConstructor`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`PropertiesConstructor`}),` — `,c.jsx(r.strong,{children:`статическая утилита`}),` для путей пакетов конструкторов: находит корень проекта, содержащий модули `,c.jsx(r.code,{children:`@dxtmisha`}),`.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — поднимается от `,c.jsx(r.code,{children:`rootProject`}),` (по умолчанию текущий корень) не более чем на `,c.jsx(r.code,{children:`maxDepth`}),` уровней (`,c.jsx(r.code,{children:`10`}),`) и возвращает найденный путь.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { PropertiesConstructor } from '@dxtmisha/scripts'

const root = PropertiesConstructor.getRootProject()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};