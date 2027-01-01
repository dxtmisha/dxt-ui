import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaStorage - Document storage management`}),`
`,c.jsx(t.h1,{id:`usefigmastorage`,children:c.jsx(t.code,{children:`useFigmaStorage`})}),`
`,c.jsxs(t.p,{children:[`A reactive wrapper for Figma's shared storage (PluginData). It synchronizes a Vue `,c.jsx(t.code,{children:`shallowRef`}),` with data stored within the Figma document (either globally or on a specific node), enabling shared persistent data across all users of the file.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — The key name in the plugin storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T`}),` — The default value if no data is found in storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — (Optional) The identifier (ID) of the node to attach the storage to. If not provided, the document root is used.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<T | undefined>`}),` — A reactive reference to the stored value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — A reactive boolean indicating if the initial fetch is in progress.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaStorage } from '@dxtmisha/figma-ref'

// Access document-level storage
const { item: projectConfig, loading } = useFigmaStorage('project-config', { version: '1.0' })

// Updates are automatically saved to Figma's PluginData
projectConfig.value.version = '1.1'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};