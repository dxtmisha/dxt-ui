import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaStorage - Document storage management`}),`
`,c.jsx(n.h1,{id:`usefigmastorage`,children:c.jsx(n.code,{children:`useFigmaStorage`})}),`
`,c.jsxs(n.p,{children:[`A reactive wrapper for Figma's shared storage (PluginData). It synchronizes a Vue `,c.jsx(n.code,{children:`shallowRef`}),` with data stored within the Figma document (either globally or on a specific node), enabling shared persistent data across all users of the file.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — The key name in the plugin storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T`}),` — The default value if no data is found in storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — (Optional) The identifier (ID) of the node to attach the storage to. If not provided, the document root is used.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<T | undefined>`}),` — A reactive reference to the stored value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — A reactive boolean indicating if the initial fetch is in progress.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaStorage } from '@dxtmisha/figma-ref'

// Access document-level storage
const { item: projectConfig, loading } = useFigmaStorage('project-config', { version: '1.0' })

// Updates are automatically saved to Figma's PluginData
projectConfig.value.version = '1.1'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};