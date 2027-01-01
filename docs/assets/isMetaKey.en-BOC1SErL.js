import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isMetaKey - Check for meta/modifier key press`}),`
`,c.jsx(t.h1,{id:`ismetakey`,children:c.jsx(t.code,{children:`isMetaKey`})}),`
`,c.jsx(t.p,{children:`Checks if a key event contains active modifier/meta keys (Command, Alt/Option, Control). This function is useful for filtering keyboard events when you want to ignore modifier key combinations (e.g., CMD+C, CTRL+V, ALT+TAB).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | MouseEvent | Event | null`}),` — the keyboard or mouse event object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if any of `,c.jsx(t.code,{children:`metaKey`}),`, `,c.jsx(t.code,{children:`altKey`}),`, or `,c.jsx(t.code,{children:`ctrlKey`}),` is pressed, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Supported event properties:`}),`
The function checks the following event properties:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`metaKey`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`altKey`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`ctrlKey`})}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isMetaKey } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isMetaKey(event)) {
    // Ignore modifier combinations
    return
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};