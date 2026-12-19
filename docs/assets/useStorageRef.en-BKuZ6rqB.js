import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useStorageRef - Local storage management`}),`
`,c.jsx(n.h1,{id:`usestorageref`,children:c.jsx(n.code,{children:`useStorageRef`})}),`
`,c.jsxs(n.p,{children:[`Composable for managing reactive data in `,c.jsx(n.code,{children:`localStorage`}),` with automatic synchronization across different tabs/windows. Uses a singleton pattern.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the name of the key in `,c.jsx(n.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — the initial value if nothing is found in storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: number`}),` — cache time in seconds.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Ref<T | undefined>`}),` — a reactive reference to the local storage value.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

const settings = useStorageRef('app-settings', { theme: 'dark' })

// Updates here sync with localStorage and other open tabs
settings.value.theme = 'light'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};