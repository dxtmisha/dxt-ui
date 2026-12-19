import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma/Classes/FigmaUiMessenger - Frontend Messenger`}),`
`,c.jsx(n.h1,{id:`figmauimessenger-class`,children:`FigmaUiMessenger Class`}),`
`,c.jsxs(n.p,{children:[`Messenger for the Figma UI side (frontend). It handles sending messages to the Figma plugin and listening for messages from the plugin using the browser's `,c.jsx(n.code,{children:`postMessage`}),` API.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`FigmaPostAbstract`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaUiMessenger } from '@dxtmisha/figma'

const messenger = new FigmaUiMessenger()
  .make()
  .add('plugin-update', (data) => console.log('Plugin:', data))
`})}),`
`,c.jsx(n.h2,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsx(n.h3,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsxs(n.p,{children:[`Returns the singleton instance of `,c.jsx(n.code,{children:`FigmaUiMessenger`}),` and initializes its window message listener (`,c.jsx(n.code,{children:`make()`}),`) automatically.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FigmaUiMessenger`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const messenger = FigmaUiMessenger.getInstance()
`})}),`
`,c.jsx(n.h3,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Resets the current singleton instance of `,c.jsx(n.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`FigmaUiMessenger.reset()
`})}),`
`,c.jsx(n.h2,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h3,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Initializes the message listener using the `,c.jsx(n.code,{children:`window`}),` message event. Should be called once to start receiving messages from the plugin (backend).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.make()
`})}),`
`,c.jsx(n.h3,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Registers a listener for a specific message type coming from the plugin (backend).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Unique identifier for the message type to listen for.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (message: Message) => void`}),` — function to execute when a matching message arrives from the plugin.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.add('selection-changed', (data) => {
  renderSidebar(data.nodes)
})
`})}),`
`,c.jsx(n.h3,{id:`post`,children:c.jsx(n.code,{children:`post`})}),`
`,c.jsx(n.p,{children:`Sends a message to the Figma plugin backend.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The identifier of the message (type).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: Message`}),` — (Optional) Data payload to send to the plugin.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.post('create-rectangles', { count: 5, color: '#FF0000' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};