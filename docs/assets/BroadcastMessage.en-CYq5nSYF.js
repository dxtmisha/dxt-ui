import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/BroadcastMessage - BroadcastChannel Messaging`}),`
`,c.jsx(n.h1,{id:`broadcastmessage-class`,children:`BroadcastMessage Class`}),`
`,c.jsxs(n.p,{children:[`A class for handling messaging between different browser contexts (tabs, windows, iframes) using the `,c.jsx(n.code,{children:`BroadcastChannel`}),` API. It provides a convenient interface for sending and receiving data with automatic channel lifecycle management and error handling.`]}),`
`,c.jsxs(n.p,{children:[`Features automatic prefix naming to prevent conflicts and integrates with `,c.jsx(n.code,{children:`ErrorCenter`}),` for monitoring initialization failures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cross-Context Communication`}),` — simple data synchronization between all windows of the same origin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Callback-Based`}),` — automatic processing of incoming messages and errors through registered callback functions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Runtime Safety`}),` — built-in DOM environment checking prevents errors during Server-Side Rendering (SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Channel Isolation`}),` — automatic unique prefixing for channel names via `,c.jsx(n.code,{children:`DataStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strong Typing`}),` — full TypeScript generics support to ensure message data integrity.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the constructor `,c.jsx(n.code,{children:`BroadcastMessage(name, callback, callbackError, errorCenter)`}),`.`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Message = unknown`}),` — the type of the message payload.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — unique channel name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (event: MessageEvent<Message>) => void`}),` — callback function executed when a message is received.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callbackError?: (event: MessageEvent<Message>) => void`}),` — callback function executed when a message error occurs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter: ErrorCenterInstance`}),` — error center instance (defaults to: `,c.jsx(n.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

const messenger = new BroadcastMessage<string>(
  'my-channel',
  (event) => console.log('Received:', event.data)
)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post(message: Message): this`}),` — Sends a message to listeners in the same channel. Reports synchronous send errors to the error center and returns the instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Closes the channel and stops listening for messages.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-and-access`,children:`Configuration and Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChannel(): BroadcastChannel | undefined`}),` — Returns the underlying `,c.jsx(n.code,{children:`BroadcastChannel`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback?: (event: MessageEvent<Message>) => void): this`}),` — Updates the function for processing incoming messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbackError(callbackError?: (event: MessageEvent<Message>) => void): this`}),` — Updates the function for processing message errors.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`syncing-state-between-tabs`,children:`Syncing State Between Tabs`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`updating-data-handler-on-the-fly`,children:`Updating Data Handler on the Fly`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const messenger = new BroadcastMessage('data-sync')

messenger.setCallback((event) => {
  console.log('New data received:', event.data)
})

messenger.post({ id: 1, status: 'active' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};