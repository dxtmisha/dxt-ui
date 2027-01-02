import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getInjectNearest - Ближайшее непустое внедрённое значение`}),`
`,c.jsx(t.h1,{id:`getinjectnearest`,children:c.jsx(t.code,{children:`getInjectNearest`})}),`
`,c.jsxs(t.p,{children:[`Ищет вверх по цепочке Vue `,c.jsx(t.strong,{children:`provide/inject`}),` ближайшее значение, отличное от `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`, разворачивая `,c.jsx(t.code,{children:`Ref`}),` и `,c.jsx(t.code,{children:`ComputedRef`}),` на каждом уровне. Ложные значения (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) сохраняются.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: InjectionKey<RefOrNormal<T>> | string`}),` — ключ внедрения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D | (() => D)`}),` — значение или фабрика, возвращаемые, если ничего не найдено.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`InjectedValue`}),` — найденное значение или `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getInjectNearest } from '@dxtmisha/functional'

// дальний предок передаёт 'theme', ближний передаёт undefined
const theme = getInjectNearest<string, string>('theme', 'light')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};