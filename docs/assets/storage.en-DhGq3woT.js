import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/4. Data Storage`}),`
`,c.jsx(t.h1,{id:`working-with-storage`,children:`Working with Storage`}),`
`,c.jsx(t.p,{children:`Figma provides two main mechanisms for saving data: local user storage and shared document storage. The library offers typed wrappers for both methods, providing convenient access and synchronization.`}),`
`,c.jsx(t.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`On the plugin code side, it is necessary to initialize message listeners to synchronize data with the interface.`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupStorage, setupClientStorage } from '@dxtmisha/figma-code'

// Activate listeners for both storage types
setupStorage()
setupClientStorage()
`})}),`
`,c.jsx(t.h3,{id:`direct-usage`,children:`Direct Usage`}),`
`,c.jsx(t.p,{children:`You can work with storage data directly in the backend code:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorage, FigmaClientStorage } from '@dxtmisha/figma-code'

// Shared document storage
const storage = FigmaStorage.getInstance<string>('project-theme')
storage.set('dark')

// Personal user storage
const client = FigmaClientStorage.getInstance<boolean>('show-onboarding')
await client.set(true)
`})}),`
`,c.jsx(t.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`In the plugin interface, data is accessible through reactive hooks that automatically synchronize with the backend.`}),`
`,c.jsx(t.h3,{id:`reactive-usage-vue`,children:`Reactive Usage (Vue)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaStorage, useFigmaClientStorage } from '@dxtmisha/figma-ref'

// Synchronization with the document
const { item: theme } = useFigmaStorage('project-theme', 'light')

// Synchronization with personal user settings
const { item: isSeen } = useFigmaClientStorage('show-onboarding', false)

// When .value changes, data is automatically sent to Figma
theme.value = 'dark'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};