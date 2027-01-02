import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/MapProvideInclude - Providing the map context`}),`
`,c.jsx(t.h1,{id:`mapprovideinclude-class`,children:`MapProvideInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MapProvideInclude`}),` class `,c.jsxs(t.strong,{children:[`provides a `,c.jsx(t.code,{children:`MapContext`})]}),` to child map parts through Vue `,c.jsx(t.code,{children:`provide`}),`; the callbacks delegate lazily to the subsystems of the master map.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`new MapProvideInclude(context)`}),` — create it inside component `,c.jsx(t.code,{children:`setup`}),`. Children read the context with `,c.jsx(t.code,{children:`MapContextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MapProvideInclude, type MapContext } from '@dxtmisha/constructor'

const setupMap = (context: MapContext) => new MapProvideInclude(context)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};