import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useStorageRef - Local storage management`}),`
`,c.jsx(t.h1,{id:`usestorageref`,children:c.jsx(t.code,{children:`useStorageRef`})}),`
`,c.jsxs(t.p,{children:[`Composable for managing reactive data in `,c.jsx(t.code,{children:`localStorage`}),` with automatic synchronization across different tabs/windows. Uses a singleton pattern.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the name of the key in `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T)`}),` — the initial value if nothing is found in storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache?: number`}),` — cache time in seconds.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Ref<T | undefined>`}),` — a reactive reference to the local storage value.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

const settings = useStorageRef('app-settings', { theme: 'dark' })

// Updates here sync with localStorage and other open tabs
settings.value.theme = 'light'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};