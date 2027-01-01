import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isMetaKey - Check for meta/modifier key press`}),`
`,c.jsx(n.h1,{id:`ismetakey`,children:c.jsx(n.code,{children:`isMetaKey`})}),`
`,c.jsx(n.p,{children:`Checks if a key event contains active modifier/meta keys (Command, Alt/Option, Control). This function is useful for filtering keyboard events when you want to ignore modifier key combinations (e.g., CMD+C, CTRL+V, ALT+TAB).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | MouseEvent | Event | null`}),` — the keyboard or mouse event object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if any of `,c.jsx(n.code,{children:`metaKey`}),`, `,c.jsx(n.code,{children:`altKey`}),`, or `,c.jsx(n.code,{children:`ctrlKey`}),` is pressed, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Supported event properties:`}),`
The function checks the following event properties:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`metaKey`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`altKey`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`ctrlKey`})}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isMetaKey } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isMetaKey(event)) {
    // Ignore modifier combinations
    return
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};