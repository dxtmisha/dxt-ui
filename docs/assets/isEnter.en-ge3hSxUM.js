import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isEnter - Check for Enter or Space key press`}),`
`,c.jsx(n.h1,{id:`isenter`,children:c.jsx(n.code,{children:`isEnter`})}),`
`,c.jsxs(n.p,{children:[`Checks if the pressed key is `,c.jsx(n.code,{children:`Enter`}),` or `,c.jsx(n.code,{children:`Space`}),` (WAI-ARIA action key) outside of text input elements. This function is designed for keyboard activation of interactive controls (buttons, links, cards).`]}),`
`,c.jsxs(n.p,{children:[`If focus is inside an input field (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`contenteditable`}),`), the function returns `,c.jsx(n.code,{children:`false`}),` to avoid interfering with regular text entry, unless explicitly overridden by `,c.jsx(n.code,{children:`isInputElement`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | null`}),` — the keyboard event object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInputElement?: boolean`}),` — explicit override flag: `,c.jsx(n.code,{children:`true`}),` to treat target as an input (returns `,c.jsx(n.code,{children:`false`}),`), `,c.jsx(n.code,{children:`false`}),` to allow activation even inside input elements. If omitted, determined automatically via `,c.jsx(n.code,{children:`isInput(event.target)`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`Enter`}),` or `,c.jsx(n.code,{children:`Space`}),` is pressed outside of an input element (or when explicitly allowed), otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Supported event properties:`}),`
The function checks the following event properties:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key`}),`: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`' '`}),`, `,c.jsx(n.code,{children:`'Spacebar'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code`}),`: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`'NumpadEnter'`}),`, `,c.jsx(n.code,{children:`'Space'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyCode`}),`: `,c.jsx(n.code,{children:`13`}),`, `,c.jsx(n.code,{children:`32`})]}),`
`,c.jsxs(n.li,{children:[`IME composition guard: if `,c.jsx(n.code,{children:`event.isComposing === true`}),`, the function always returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isEnter } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isEnter(event)) {
    console.log('Enter or Space pressed')
    // Perform action
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};