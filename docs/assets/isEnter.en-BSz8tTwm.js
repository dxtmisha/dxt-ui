import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isEnter - Check for Enter or Space key press`}),`
`,c.jsx(t.h1,{id:`isenter`,children:c.jsx(t.code,{children:`isEnter`})}),`
`,c.jsxs(t.p,{children:[`Checks if the pressed key is `,c.jsx(t.code,{children:`Enter`}),` or `,c.jsx(t.code,{children:`Space`}),` (WAI-ARIA action key) outside of text input elements. This function is designed for keyboard activation of interactive controls (buttons, links, cards).`]}),`
`,c.jsxs(t.p,{children:[`If focus is inside an input field (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`contenteditable`}),`), the function returns `,c.jsx(t.code,{children:`false`}),` to avoid interfering with regular text entry, unless explicitly overridden by `,c.jsx(t.code,{children:`isInputElement`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | null`}),` — the keyboard event object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInputElement?: boolean`}),` — explicit override flag: `,c.jsx(t.code,{children:`true`}),` to treat target as an input (returns `,c.jsx(t.code,{children:`false`}),`), `,c.jsx(t.code,{children:`false`}),` to allow activation even inside input elements. If omitted, determined automatically via `,c.jsx(t.code,{children:`isInput(event.target)`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`Enter`}),` or `,c.jsx(t.code,{children:`Space`}),` is pressed outside of an input element (or when explicitly allowed), otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Supported event properties:`}),`
The function checks the following event properties:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key`}),`: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`' '`}),`, `,c.jsx(t.code,{children:`'Spacebar'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code`}),`: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`'NumpadEnter'`}),`, `,c.jsx(t.code,{children:`'Space'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyCode`}),`: `,c.jsx(t.code,{children:`13`}),`, `,c.jsx(t.code,{children:`32`})]}),`
`,c.jsxs(t.li,{children:[`IME composition guard: if `,c.jsx(t.code,{children:`event.isComposing === true`}),`, the function always returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isEnter } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isEnter(event)) {
    console.log('Enter or Space pressed')
    // Perform action
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};