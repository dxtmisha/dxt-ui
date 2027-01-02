import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/8. Cross-tab messaging`}),`
`,c.jsx(t.h1,{id:`cross-tab-messaging`,children:`Cross-tab messaging`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`BroadcastMessage`}),` class provides a simple wrapper around the native `,c.jsx(t.code,{children:`BroadcastChannel`}),` API for synchronization and communication between different browser tabs or windows within the same origin.`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.p,{children:`To start communicating, create an instance of the class by specifying a channel name and a callback function to handle incoming messages.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// 1. Initialize the channel
const messenger = new BroadcastMessage('my-feature-channel', (event) => {
  console.log('Received message:', event.data)
})

// 2. Send a message to other tabs
messenger.post({ action: 'update', id: 123 })
`})}),`
`,c.jsx(t.p,{children:`The library automatically prefixes channel names with a unique session ID to ensure that messages from different application instances do not conflict.`}),`
`,c.jsx(t.h2,{id:`handling-messages`,children:`Handling Messages`}),`
`,c.jsx(t.p,{children:`You can update or set callbacks after initialization using the following methods:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback)`}),` — sets the main message handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbackError(callback)`}),` — sets a handler for message errors (e.g., serialization issues).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.setCallback((event) => {
  if (event.data.type === 'REFRESH') {
    window.location.reload()
  }
})
`})}),`
`,c.jsx(t.h2,{id:`advanced-access`,children:`Advanced Access`}),`
`,c.jsxs(t.p,{children:[`If you need direct access to the underlying `,c.jsx(t.code,{children:`BroadcastChannel`}),` instance, use the `,c.jsx(t.code,{children:`getChannel()`}),` method.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const nativeChannel = messenger.getChannel()

if (nativeChannel) {
  console.log('Current channel name:', nativeChannel.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};