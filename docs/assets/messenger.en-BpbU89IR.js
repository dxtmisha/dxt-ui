import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/3. Figma/1. Messenger System`}),`
`,c.jsx(n.h1,{id:`working-with-messages-messenger`,children:`Working with Messages (Messenger)`}),`
`,c.jsxs(n.p,{children:[`The messaging mechanism is the central link in the architecture of Figma plugins. Since the "Code Side" (Sandbox) and the "Interface Side" (UI) run in isolated environments, any interaction between them requires the use of the `,c.jsx(n.code,{children:`postMessage`}),` system.`]}),`
`,c.jsx(n.p,{children:`The library simplifies this process by providing standardized messengers and automatic routing.`}),`
`,c.jsx(n.h2,{id:`initialization-and-security`,children:`Initialization and Security`}),`
`,c.jsxs(n.p,{children:[`Figma plugins operate in an environment where multiple plugins can be active simultaneously. To prevent message conflicts and ensure that your UI only processes data from your specific plugin, the library uses the `,c.jsx(n.code,{children:`FigmaPostCode`}),` system.`]}),`
`,c.jsxs(n.p,{children:[`Both the `,c.jsx(n.strong,{children:`Backend`}),` and the `,c.jsx(n.strong,{children:`Interface`}),` must be initialized with the same unique identifier (typically the `,c.jsx(n.code,{children:`id`}),` from your `,c.jsx(n.code,{children:`manifest.json`}),`) before using the messengers.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// Must be called on both sides (Code and UI)
FigmaPostCode.set(manifest.id)
`})}),`
`,c.jsx(n.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsxs(n.p,{children:[`On the code side, the `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` class is used to subscribe to events and send data to the UI.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import { FigmaPluginMessenger } from '@dxtmisha/figma-code'
import manifest from '../manifest.json'

// 1. Initialize identification
FigmaPostCode.set(manifest.id)

// 2. Work with the messenger
const messenger = FigmaPluginMessenger.getInstance()

messenger.add('my-action', (data) => {
  console.log('Data received:', data)
  messenger.post('my-action', { status: 'success' })
})
`})}),`
`,c.jsx(n.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsxs(n.p,{children:[`In the interface, the mirror class `,c.jsx(n.code,{children:`FigmaUiMessenger`}),` is used for interaction with the backend.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import { FigmaUiMessenger } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// 1. Initialize identification (same ID as backend)
FigmaPostCode.set(manifest.id)

// 2. Work with the messenger
const messenger = FigmaUiMessenger.getInstance()

messenger.post('my-action', { payload: 'hello' })

messenger.add('my-action', (result) => {
  console.log('Result:', result)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};