import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Composables/useFigmaStorage - Storage management`}),`
`,c.jsx(n.h1,{id:`usefigmastorage`,children:c.jsx(n.code,{children:`useFigmaStorage`})}),`
`,c.jsxs(n.p,{children:[`Composable for managing data in Figma's `,c.jsx(n.code,{children:`PluginData`}),`. It uses a singleton pattern to ensure that multiple calls with the same key and node return the same `,c.jsx(n.code,{children:`FigmaStorage`}),` instance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the unique key name for the storage item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: PluginDataMixin`}),` — (Optional) the Figma node where the data is stored. Defaults to `,c.jsx(n.code,{children:`figma.root`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: number`}),` — (Optional) cache time in seconds (TTL).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FigmaStorage<T>`}),` — an instance of the `,c.jsx(n.code,{children:`FigmaStorage`}),` class for data management.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaStorage } from '@dxtmisha/figma-code'

// 1. Initialize storage for plugin settings
const settings = useFigmaStorage('settings')

// 2. Retrieve data with a default value
const theme = settings.get('dark')

// 3. Update data
settings.set('light')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};