import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/figma-code/Classes/FigmaPluginMessenger - Plugin messenger (Backend)`}),`
`,c.jsxs(n.h1,{id:`class-figmapluginmessenger`,children:[`Class `,c.jsx(n.code,{children:`FigmaPluginMessenger`})]}),`
`,c.jsxs(n.p,{children:[`A specialized messenger for the Figma plugin backend. It extends `,c.jsx(n.code,{children:`FigmaPostAbstract`}),` to provide a robust communication layer between the plugin's main logic (code side) and its user interface (UI).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Singleton Architecture`}),` — Use `,c.jsx(n.code,{children:`getInstance()`}),` to ensure all parts of the plugin use the same communication hub.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Simplified API`}),` — Wraps standard `,c.jsx(n.code,{children:`figma.ui.postMessage`}),` and `,c.jsx(n.code,{children:`figma.ui.onmessage`}),` into a more manageable interface.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Safety`}),` — Supports generic types for messages to ensure data consistency.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Access the singleton instance using the static `,c.jsx(n.code,{children:`getInstance()`}),` method.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPluginMessenger } from '@dxtmisha/figma-code'

const messenger = FigmaPluginMessenger.getInstance()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`communication`,children:`Communication`}),`
`,c.jsx(n.p,{children:`Methods for sending and receiving messages.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post<Message>(type: string, message?: Message): void`}),` — Sends a message of a specific type to the Figma UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Resets the current singleton instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(type: string, callback: (data: any) => void): this`}),` — (Inherited) Registers a listener for messages from the UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(type: string): this`}),` — (Inherited) Removes a listener.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};