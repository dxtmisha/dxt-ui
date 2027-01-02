import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma/Classes/FigmaPostAbstract - Base Messaging Class`}),`
`,c.jsx(t.h1,{id:`figmapostabstract-class`,children:`FigmaPostAbstract Class`}),`
`,c.jsx(t.p,{children:`Base abstract class for managing messaging between the Figma plugin (backend) and the UI (frontend). It provides a structured foundation for bidirectional communication with built-in verification and multiple listener management.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bidirectional Support`}),` — Foundation for both `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` and `,c.jsx(t.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Message Verification`}),` — Uses `,c.jsx(t.code,{children:`FigmaPostCode`}),` to ensure that messages originated from the same plugin instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multicast Listeners`}),` — Supports multiple callbacks for a single message type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Method Chaining`}),` — Methods like `,c.jsx(t.code,{children:`make`}),` and `,c.jsx(t.code,{children:`add`}),` return `,c.jsx(t.code,{children:`this`}),`, allowing for a more concise initialization.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Initializes the message listener. This method ensures that the environment-specific setup (`,c.jsx(t.code,{children:`prepare`}),`) is executed exactly once, regardless of how many times `,c.jsx(t.code,{children:`make`}),` is called.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const messenger = new FigmaPluginMessenger().make()
`})}),`
`,c.jsx(t.h3,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Registers a callback function to be executed when a message of a specific type is received.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The unique identifier for the message type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — The function to call when the message is received. Receives the message data as its first argument.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`once: boolean = false`}),` — If set to `,c.jsx(t.code,{children:`true`}),`, the callback will be automatically removed after being called once.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger
  .add('update-selection', (data) => console.log('Selection:', data.count))
  .add('init', (data) => console.log('Init:', data), true)
  .add('close', () => figma.closePlugin())
`})}),`
`,c.jsx(t.h3,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Removes a previously registered callback function for a specific message type.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The unique identifier for the message type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: UiFigmaMessengerCallback<Message>`}),` — The function to be removed from the listeners.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const onUpdate = (data) => console.log('Selection:', data.count)

messenger
  .add('update-selection', onUpdate)
  .remove('update-selection', onUpdate)
`})}),`
`,c.jsx(t.h2,{id:`data-structures`,children:`Data Structures`}),`
`,c.jsx(t.h3,{id:`uifigmamessengerdata`,children:c.jsx(t.code,{children:`UiFigmaMessengerData`})}),`
`,c.jsx(t.p,{children:`The structure of the data object passed through the messaging pipeline:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — The verification code from `,c.jsx(t.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The identifier of the message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — The actual payload data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`extending-the-class`,children:`Extending the Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FigmaPostAbstract`}),` is an abstract class that serves as a foundation for creating custom messengers. To use it, you must create a subclass and implement two required methods:`]}),`
`,c.jsx(t.h3,{id:`post`,children:c.jsx(t.code,{children:`post`})}),`
`,c.jsxs(t.p,{children:[`An abstract method for implementing the logic to send messages to the other side. In a derived class, this method should encapsulate the system-specific send call (e.g., `,c.jsx(t.code,{children:`postMessage`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The unique identifier for the message type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — The message data to be sent.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`post<Message>(type: string, message?: Message): void {
  // Implementation of system sending
}
`})}),`
`,c.jsx(t.h3,{id:`prepare`,children:c.jsx(t.code,{children:`prepare`})}),`
`,c.jsxs(t.p,{children:[`An abstract protected method for setting up the system's incoming event listener. This method is called automatically once when `,c.jsx(t.code,{children:`make()`}),` is executed. Within the implementation, `,c.jsx(t.code,{children:`this.onMessage(data)`}),` must be called whenever data is received.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected prepare(): void {
  // Setup subscription to system events
}
`})}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.p,{children:`Once you have implemented your custom class, work with it as follows:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initialization`}),`: Call the `,c.jsx(t.code,{children:`make()`}),` method to start the listener (triggers your `,c.jsx(t.code,{children:`prepare`}),` implementation).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Subscribing`}),`: Use the `,c.jsx(t.code,{children:`add(type, callback)`}),` method to handle incoming data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sending`}),`: Use the `,c.jsx(t.code,{children:`post(type, data)`}),` method.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = new MyMessenger().make();

messenger.add('my-event', (data) => {
  console.log('Message received:', data);
});

messenger.post('my-event', { hello: 'world' });
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};