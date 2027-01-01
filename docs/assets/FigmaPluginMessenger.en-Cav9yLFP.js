import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaPluginMessenger - Plugin messenger (Backend)`}),`
`,c.jsxs(t.h1,{id:`class-figmapluginmessenger`,children:[`Class `,c.jsx(t.code,{children:`FigmaPluginMessenger`})]}),`
`,c.jsxs(t.p,{children:[`A specialized messenger for the Figma plugin backend. It extends `,c.jsx(t.code,{children:`FigmaPostAbstract`}),` to provide a robust communication layer between the plugin's main logic (code side) and its user interface (UI).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Singleton Architecture`}),` — Use `,c.jsx(t.code,{children:`getInstance()`}),` to ensure all parts of the plugin use the same communication hub.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Simplified API`}),` — Wraps standard `,c.jsx(t.code,{children:`figma.ui.postMessage`}),` and `,c.jsx(t.code,{children:`figma.ui.onmessage`}),` into a more manageable interface.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Safety`}),` — Supports generic types for messages to ensure data consistency.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Access the singleton instance using the static `,c.jsx(t.code,{children:`getInstance()`}),` method.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPluginMessenger } from '@dxtmisha/figma-code'

const messenger = FigmaPluginMessenger.getInstance()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`communication`,children:`Communication`}),`
`,c.jsx(t.p,{children:`Methods for sending and receiving messages.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post<Message>(type: string, message?: Message): void`}),` — Sends a message of a specific type to the Figma UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Resets the current singleton instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(type: string, callback: (data: any) => void): this`}),` — (Inherited) Registers a listener for messages from the UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(type: string): this`}),` — (Inherited) Removes a listener.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};