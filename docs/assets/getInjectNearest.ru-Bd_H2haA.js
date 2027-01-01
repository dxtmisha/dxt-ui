import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getInjectNearest - Ближайшее непустое внедрённое значение`}),`
`,c.jsx(n.h1,{id:`getinjectnearest`,children:c.jsx(n.code,{children:`getInjectNearest`})}),`
`,c.jsxs(n.p,{children:[`Ищет вверх по цепочке Vue `,c.jsx(n.strong,{children:`provide/inject`}),` ближайшее значение, отличное от `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`, разворачивая `,c.jsx(n.code,{children:`Ref`}),` и `,c.jsx(n.code,{children:`ComputedRef`}),` на каждом уровне. Ложные значения (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) сохраняются.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: InjectionKey<RefOrNormal<T>> | string`}),` — ключ внедрения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D | (() => D)`}),` — значение или фабрика, возвращаемые, если ничего не найдено.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`InjectedValue`}),` — найденное значение или `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getInjectNearest } from '@dxtmisha/functional'

// дальний предок передаёт 'theme', ближний передаёт undefined
const theme = getInjectNearest<string, string>('theme', 'light')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};