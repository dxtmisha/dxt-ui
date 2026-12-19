import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/8. Cross-tab messaging`}),`
`,c.jsx(n.h1,{id:`cross-tab-messaging`,children:`Cross-tab messaging`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`BroadcastMessage`}),` class provides a simple wrapper around the native `,c.jsx(n.code,{children:`BroadcastChannel`}),` API for synchronization and communication between different browser tabs or windows within the same origin.`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.p,{children:`To start communicating, create an instance of the class by specifying a channel name and a callback function to handle incoming messages.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// 1. Initialize the channel
const messenger = new BroadcastMessage('my-feature-channel', (event) => {
  console.log('Received message:', event.data)
})

// 2. Send a message to other tabs
messenger.post({ action: 'update', id: 123 })
`})}),`
`,c.jsx(n.p,{children:`The library automatically prefixes channel names with a unique session ID to ensure that messages from different application instances do not conflict.`}),`
`,c.jsx(n.h2,{id:`handling-messages`,children:`Handling Messages`}),`
`,c.jsx(n.p,{children:`You can update or set callbacks after initialization using the following methods:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback)`}),` — sets the main message handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbackError(callback)`}),` — sets a handler for message errors (e.g., serialization issues).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.setCallback((event) => {
  if (event.data.type === 'REFRESH') {
    window.location.reload()
  }
})
`})}),`
`,c.jsx(n.h2,{id:`advanced-access`,children:`Advanced Access`}),`
`,c.jsxs(n.p,{children:[`If you need direct access to the underlying `,c.jsx(n.code,{children:`BroadcastChannel`}),` instance, use the `,c.jsx(n.code,{children:`getChannel()`}),` method.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const nativeChannel = messenger.getChannel()

if (nativeChannel) {
  console.log('Current channel name:', nativeChannel.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};