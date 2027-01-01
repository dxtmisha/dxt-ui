import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useBroadcastValueRef - Data Syncing Between Tabs`}),`
`,c.jsx(t.h1,{id:`usebroadcastvalueref`,children:c.jsx(t.code,{children:`useBroadcastValueRef`})}),`
`,c.jsxs(t.p,{children:[`A composable for creating a reactive variable whose value is synchronized across all open browser tabs within the same domain. It uses `,c.jsx(t.code,{children:`BroadcastChannel`}),` via the `,c.jsx(t.code,{children:`BroadcastMessage`}),` class.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — a unique name for the value. This will be used to create the communication channel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — default value. Can be static or a function.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Ref<T | string | undefined>`}),` — a reactive reference to the value. When the value changes in one tab, it automatically updates in all others.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Key Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Uses the `,c.jsx(t.strong,{children:`Singleton`}),` pattern: calling it with the same `,c.jsx(t.code,{children:`name`}),` within one application returns the same `,c.jsx(t.code,{children:`Ref`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[`Automatically prefixes the name with `,c.jsx(t.code,{children:`broadcast--`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useBroadcastValueRef } from '@dxtmisha/functional'

// Tab 1
const userStatus = useBroadcastValueRef('user-status', 'offline')
userStatus.value = 'online'

// Tab 2 (same domain)
const userStatus = useBroadcastValueRef('user-status', 'offline')
// userStatus.value automatically becomes 'online'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};