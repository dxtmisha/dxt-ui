import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/1. Messenger System`}),`
`,c.jsx(t.h1,{id:`working-with-messages-messenger`,children:`Working with Messages (Messenger)`}),`
`,c.jsxs(t.p,{children:[`The messaging mechanism is the central link in the architecture of Figma plugins. Since the "Code Side" (Sandbox) and the "Interface Side" (UI) run in isolated environments, any interaction between them requires the use of the `,c.jsx(t.code,{children:`postMessage`}),` system.`]}),`
`,c.jsx(t.p,{children:`The library simplifies this process by providing standardized messengers and automatic routing.`}),`
`,c.jsx(t.h2,{id:`initialization-and-security`,children:`Initialization and Security`}),`
`,c.jsxs(t.p,{children:[`Figma plugins operate in an environment where multiple plugins can be active simultaneously. To prevent message conflicts and ensure that your UI only processes data from your specific plugin, the library uses the `,c.jsx(t.code,{children:`FigmaPostCode`}),` system.`]}),`
`,c.jsxs(t.p,{children:[`Both the `,c.jsx(t.strong,{children:`Backend`}),` and the `,c.jsx(t.strong,{children:`Interface`}),` must be initialized with the same unique identifier (typically the `,c.jsx(t.code,{children:`id`}),` from your `,c.jsx(t.code,{children:`manifest.json`}),`) before using the messengers.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// Must be called on both sides (Code and UI)
FigmaPostCode.set(manifest.id)
`})}),`
`,c.jsx(t.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsxs(t.p,{children:[`On the code side, the `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` class is used to subscribe to events and send data to the UI.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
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
`,c.jsx(t.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsxs(t.p,{children:[`In the interface, the mirror class `,c.jsx(t.code,{children:`FigmaUiMessenger`}),` is used for interaction with the backend.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};