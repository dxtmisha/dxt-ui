import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useBroadcastValueRef - Data Syncing Between Tabs`}),`
`,c.jsx(n.h1,{id:`usebroadcastvalueref`,children:c.jsx(n.code,{children:`useBroadcastValueRef`})}),`
`,c.jsxs(n.p,{children:[`A composable for creating a reactive variable whose value is synchronized across all open browser tabs within the same domain. It uses `,c.jsx(n.code,{children:`BroadcastChannel`}),` via the `,c.jsx(n.code,{children:`BroadcastMessage`}),` class.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — a unique name for the value. This will be used to create the communication channel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — default value. Can be static or a function.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Ref<T | string | undefined>`}),` — a reactive reference to the value. When the value changes in one tab, it automatically updates in all others.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Key Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Uses the `,c.jsx(n.strong,{children:`Singleton`}),` pattern: calling it with the same `,c.jsx(n.code,{children:`name`}),` within one application returns the same `,c.jsx(n.code,{children:`Ref`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[`Automatically prefixes the name with `,c.jsx(n.code,{children:`broadcast--`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useBroadcastValueRef } from '@dxtmisha/functional'

// Tab 1
const userStatus = useBroadcastValueRef('user-status', 'offline')
userStatus.value = 'online'

// Tab 2 (same domain)
const userStatus = useBroadcastValueRef('user-status', 'offline')
// userStatus.value automatically becomes 'online'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};