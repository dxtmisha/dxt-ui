import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/createElement - Create an HTML element`}),`
`,c.jsx(n.h1,{id:`createelement`,children:c.jsx(n.code,{children:`createElement`})}),`
`,c.jsx(n.p,{children:`In a browser environment, creates a new HTML element with the specified tag name and inserts it into the DOM tree.`}),`
`,c.jsxs(n.p,{children:[`The function relies on `,c.jsx(n.code,{children:`isDomRuntime()`}),` to verify the presence of a DOM environment. If the code executes outside the browser (e.g., during SSR on the server), the function will return `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning (SSR):`}),` When running on the server, the function always returns `,c.jsx(n.code,{children:`undefined`}),`. If you use it within a component's rendering logic, it may lead to hydration mismatches. It is recommended to call this function only inside lifecycle hooks that run exclusively on the client (e.g., `,c.jsx(n.code,{children:`onMounted`}),` in Vue or `,c.jsx(n.code,{children:`useEffect`}),` in React).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parentElement?: Element | DocumentFragment | null`}),` — The parent DOM node (`,c.jsx(n.code,{children:`Element`}),` or `,c.jsx(n.code,{children:`DocumentFragment`}),`) into which the new node will be inserted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tagName: string = 'div'`}),` — A string specifying the type of element to create (defaults to `,c.jsx(n.code,{children:`'div'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Partial<T> | Record<string, unknown> | ((element: T) => void) | null`}),` — An object containing attributes and properties for the element (e.g., `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`className`}),`, event listeners), or a callback function for custom processing of the element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`referenceElement?: Node | null`}),` — The node before which the new `,c.jsx(n.code,{children:`element`}),` is inserted. If omitted (or `,c.jsx(n.code,{children:`null`}),`), the element is appended as the last child of the parent (`,c.jsx(n.code,{children:`appendChild`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Function-valued entries in the `,c.jsx(n.code,{children:`options`}),` object are evaluated immediately as factories. To assign a function itself, such as an event handler, wrap it in another function: `,c.jsx(n.code,{children:`onclick: () => handler`}),`. Inside the `,c.jsx(n.code,{children:`options`}),` initializer callback, assign the handler directly: `,c.jsx(n.code,{children:`element.onclick = handler`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — The created HTML element, or `,c.jsx(n.code,{children:`undefined`}),` if the DOM is not available.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createElement } from '@dxtmisha/functional-basic'

const container = document.getElementById('app')

// Creating an element with a properties object
const btn = createElement(container, 'button', {
  className: 'primary-btn',
  textContent: 'Click me',
  onclick: () => () => alert('Clicked!')
})

// Custom configuration via callback function
createElement(container, 'span', (el) => {
  el.style.color = 'red'
  el.dataset.customId = '123'
  el.textContent = 'Error text'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};