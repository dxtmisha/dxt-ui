import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma/Classes/FigmaPostAbstract - Base Messaging Class`}),`
`,c.jsx(n.h1,{id:`figmapostabstract-class`,children:`FigmaPostAbstract Class`}),`
`,c.jsx(n.p,{children:`Base abstract class for managing messaging between the Figma plugin (backend) and the UI (frontend). It provides a structured foundation for bidirectional communication with built-in verification and multiple listener management.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bidirectional Support`}),` — Foundation for both `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` and `,c.jsx(n.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Message Verification`}),` — Uses `,c.jsx(n.code,{children:`FigmaPostCode`}),` to ensure that messages originated from the same plugin instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multicast Listeners`}),` — Supports multiple callbacks for a single message type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Method Chaining`}),` — Methods like `,c.jsx(n.code,{children:`make`}),` and `,c.jsx(n.code,{children:`add`}),` return `,c.jsx(n.code,{children:`this`}),`, allowing for a more concise initialization.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Initializes the message listener. This method ensures that the environment-specific setup (`,c.jsx(n.code,{children:`prepare`}),`) is executed exactly once, regardless of how many times `,c.jsx(n.code,{children:`make`}),` is called.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const messenger = new FigmaPluginMessenger().make()
`})}),`
`,c.jsx(n.h3,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Registers a callback function to be executed when a message of a specific type is received.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The unique identifier for the message type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — The function to call when the message is received. Receives the message data as its first argument.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`once: boolean = false`}),` — If set to `,c.jsx(n.code,{children:`true`}),`, the callback will be automatically removed after being called once.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger
  .add('update-selection', (data) => console.log('Selection:', data.count))
  .add('init', (data) => console.log('Init:', data), true)
  .add('close', () => figma.closePlugin())
`})}),`
`,c.jsx(n.h3,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Removes a previously registered callback function for a specific message type.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The unique identifier for the message type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — The function to be removed from the listeners.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const onUpdate = (data) => console.log('Selection:', data.count)

messenger
  .add('update-selection', onUpdate)
  .remove('update-selection', onUpdate)
`})}),`
`,c.jsx(n.h2,{id:`data-structures`,children:`Data Structures`}),`
`,c.jsx(n.h3,{id:`uifigmamessengerdata`,children:c.jsx(n.code,{children:`UiFigmaMessengerData`})}),`
`,c.jsx(n.p,{children:`The structure of the data object passed through the messaging pipeline:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — The verification code from `,c.jsx(n.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The identifier of the message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: Message`}),` — The actual payload data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`extending-the-class`,children:`Extending the Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FigmaPostAbstract`}),` is an abstract class that serves as a foundation for creating custom messengers. To use it, you must create a subclass and implement two required methods:`]}),`
`,c.jsx(n.h3,{id:`post`,children:c.jsx(n.code,{children:`post`})}),`
`,c.jsxs(n.p,{children:[`An abstract method for implementing the logic to send messages to the other side. In a derived class, this method should encapsulate the system-specific send call (e.g., `,c.jsx(n.code,{children:`postMessage`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The unique identifier for the message type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: Message`}),` — The message data to be sent.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`post<Message>(type: string, message?: Message): void {
  // Implementation of system sending
}
`})}),`
`,c.jsx(n.h3,{id:`prepare`,children:c.jsx(n.code,{children:`prepare`})}),`
`,c.jsxs(n.p,{children:[`An abstract protected method for setting up the system's incoming event listener. This method is called automatically once when `,c.jsx(n.code,{children:`make()`}),` is executed. Within the implementation, `,c.jsx(n.code,{children:`this.onMessage(data)`}),` must be called whenever data is received.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected prepare(): void {
  // Setup subscription to system events
}
`})}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.p,{children:`Once you have implemented your custom class, work with it as follows:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initialization`}),`: Call the `,c.jsx(n.code,{children:`make()`}),` method to start the listener (triggers your `,c.jsx(n.code,{children:`prepare`}),` implementation).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Subscribing`}),`: Use the `,c.jsx(n.code,{children:`add(type, callback)`}),` method to handle incoming data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sending`}),`: Use the `,c.jsx(n.code,{children:`post(type, data)`}),` method.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const messenger = new MyMessenger().make();

messenger.add('my-event', (data) => {
  console.log('Message received:', data);
});

messenger.post('my-event', { hello: 'world' });
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};