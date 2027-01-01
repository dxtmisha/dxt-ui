import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/BroadcastMessage - BroadcastChannel Messaging`}),`
`,c.jsx(t.h1,{id:`broadcastmessage-class`,children:`BroadcastMessage Class`}),`
`,c.jsxs(t.p,{children:[`A class for handling messaging between different browser contexts (tabs, windows, iframes) using the `,c.jsx(t.code,{children:`BroadcastChannel`}),` API. It provides a convenient interface for sending and receiving data with automatic channel lifecycle management and error handling.`]}),`
`,c.jsxs(t.p,{children:[`Features automatic prefix naming to prevent conflicts and integrates with `,c.jsx(t.code,{children:`ErrorCenter`}),` for monitoring initialization failures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cross-Context Communication`}),` — simple data synchronization between all windows of the same origin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Callback-Based`}),` — automatic processing of incoming messages and errors through registered callback functions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Runtime Safety`}),` — built-in DOM environment checking prevents errors during Server-Side Rendering (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Channel Isolation`}),` — automatic unique prefixing for channel names via `,c.jsx(t.code,{children:`DataStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strong Typing`}),` — full TypeScript generics support to ensure message data integrity.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the constructor `,c.jsx(t.code,{children:`BroadcastMessage(name, callback, callbackError, errorCenter)`}),`.`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Message = unknown`}),` — the type of the message payload.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — unique channel name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (event: MessageEvent<Message>) => void`}),` — callback function executed when a message is received.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callbackError?: (event: MessageEvent<Message>) => void`}),` — callback function executed when a message error occurs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter: ErrorCenterInstance`}),` — error center instance (defaults to: `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

const messenger = new BroadcastMessage<string>(
  'my-channel',
  (event) => console.log('Received:', event.data)
)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post(message: Message): this`}),` — Sends a message to listeners in the same channel. Reports synchronous send errors to the error center and returns the instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Closes the channel and stops listening for messages.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-and-access`,children:`Configuration and Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChannel(): BroadcastChannel | undefined`}),` — Returns the underlying `,c.jsx(t.code,{children:`BroadcastChannel`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback?: (event: MessageEvent<Message>) => void): this`}),` — Updates the function for processing incoming messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbackError(callbackError?: (event: MessageEvent<Message>) => void): this`}),` — Updates the function for processing message errors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`syncing-state-between-tabs`,children:`Syncing State Between Tabs`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// In all application tabs
const authChannel = new BroadcastMessage<string>('auth-status', (event) => {
  if (event.data === 'LOGOUT') {
    authModule.clearSession()
    window.location.reload()
  }
})

// When a user logs out in one of the tabs
function onLogout() {
  authChannel.post('LOGOUT')
}
`})}),`
`,c.jsx(t.h3,{id:`updating-data-handler-on-the-fly`,children:`Updating Data Handler on the Fly`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = new BroadcastMessage('data-sync')

messenger.setCallback((event) => {
  console.log('New data received:', event.data)
})

messenger.post({ id: 1, status: 'active' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};