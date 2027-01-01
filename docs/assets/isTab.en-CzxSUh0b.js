import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isTab - Check for Tab key press`}),`
`,c.jsx(t.h1,{id:`istab`,children:c.jsx(t.code,{children:`isTab`})}),`
`,c.jsxs(t.p,{children:[`Checks if the pressed key is `,c.jsx(t.code,{children:`Tab`}),`. This function is useful for handling keyboard events when you need to react to focus navigation or trap focus, while supporting accessibility (a11y) and older browsers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | null`}),` — the keyboard event object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the `,c.jsx(t.code,{children:`Tab`}),` key is pressed, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Supported event properties:`}),`
The function checks the following event properties for maximum compatibility:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code`}),`: `,c.jsx(t.code,{children:`'Tab'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key`}),`: `,c.jsx(t.code,{children:`'Tab'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyCode`}),`: `,c.jsx(t.code,{children:`9`})]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isTab } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isTab(event)) {
    console.log('Tab pressed')
    // Perform action
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};