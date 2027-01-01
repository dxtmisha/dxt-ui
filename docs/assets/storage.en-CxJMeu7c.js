import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/4. Data Storage`}),`
`,c.jsx(r.h1,{id:`working-with-storage`,children:`Working with Storage`}),`
`,c.jsx(r.p,{children:`Figma provides two main mechanisms for saving data: local user storage and shared document storage. The library offers typed wrappers for both methods, providing convenient access and synchronization.`}),`
`,c.jsx(r.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(r.p,{children:`On the plugin code side, it is necessary to initialize message listeners to synchronize data with the interface.`}),`
`,c.jsx(r.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setupStorage, setupClientStorage } from '@dxtmisha/figma-code'

// Activate listeners for both storage types
setupStorage()
setupClientStorage()
`})}),`
`,c.jsx(r.h3,{id:`direct-usage`,children:`Direct Usage`}),`
`,c.jsx(r.p,{children:`You can work with storage data directly in the backend code:`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { FigmaStorage, FigmaClientStorage } from '@dxtmisha/figma-code'

// Shared document storage
const storage = FigmaStorage.getInstance<string>('project-theme')
storage.set('dark')

// Personal user storage
const client = FigmaClientStorage.getInstance<boolean>('show-onboarding')
await client.set(true)
`})}),`
`,c.jsx(r.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsx(r.p,{children:`In the plugin interface, data is accessible through reactive hooks that automatically synchronize with the backend.`}),`
`,c.jsx(r.h3,{id:`reactive-usage-vue`,children:`Reactive Usage (Vue)`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaStorage, useFigmaClientStorage } from '@dxtmisha/figma-ref'

// Synchronization with the document
const { item: theme } = useFigmaStorage('project-theme', 'light')

// Synchronization with personal user settings
const { item: isSeen } = useFigmaClientStorage('show-onboarding', false)

// When .value changes, data is automatically sent to Figma
theme.value = 'dark'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};