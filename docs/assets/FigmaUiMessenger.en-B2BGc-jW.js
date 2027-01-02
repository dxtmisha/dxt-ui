import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma/Classes/FigmaUiMessenger - Frontend Messenger`}),`
`,c.jsx(t.h1,{id:`figmauimessenger-class`,children:`FigmaUiMessenger Class`}),`
`,c.jsxs(t.p,{children:[`Messenger for the Figma UI side (frontend). It handles sending messages to the Figma plugin and listening for messages from the plugin using the browser's `,c.jsx(t.code,{children:`postMessage`}),` API.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`FigmaPostAbstract`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaUiMessenger } from '@dxtmisha/figma'

const messenger = new FigmaUiMessenger()
  .make()
  .add('plugin-update', (data) => console.log('Plugin:', data))
`})}),`
`,c.jsx(t.h2,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsx(t.h3,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsxs(t.p,{children:[`Returns the singleton instance of `,c.jsx(t.code,{children:`FigmaUiMessenger`}),` and initializes its window message listener (`,c.jsx(t.code,{children:`make()`}),`) automatically.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FigmaUiMessenger`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = FigmaUiMessenger.getInstance()
`})}),`
`,c.jsx(t.h3,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Resets the current singleton instance of `,c.jsx(t.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`FigmaUiMessenger.reset()
`})}),`
`,c.jsx(t.h2,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Initializes the message listener using the `,c.jsx(t.code,{children:`window`}),` message event. Should be called once to start receiving messages from the plugin (backend).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.make()
`})}),`
`,c.jsx(t.h3,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Registers a listener for a specific message type coming from the plugin (backend).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Unique identifier for the message type to listen for.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (message: Message) => void`}),` — function to execute when a matching message arrives from the plugin.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.add('selection-changed', (data) => {
  renderSidebar(data.nodes)
})
`})}),`
`,c.jsx(t.h3,{id:`post`,children:c.jsx(t.code,{children:`post`})}),`
`,c.jsx(t.p,{children:`Sends a message to the Figma plugin backend.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The identifier of the message (type).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — (Optional) Data payload to send to the plugin.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.post('create-rectangles', { count: 5, color: '#FF0000' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};