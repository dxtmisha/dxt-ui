import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/createElement - Create an HTML element`}),`
`,c.jsx(t.h1,{id:`createelement`,children:c.jsx(t.code,{children:`createElement`})}),`
`,c.jsx(t.p,{children:`In a browser environment, creates a new HTML element with the specified tag name and inserts it into the DOM tree.`}),`
`,c.jsxs(t.p,{children:[`The function relies on `,c.jsx(t.code,{children:`isDomRuntime()`}),` to verify the presence of a DOM environment. If the code executes outside the browser (e.g., during SSR on the server), the function will return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning (SSR):`}),` When running on the server, the function always returns `,c.jsx(t.code,{children:`undefined`}),`. If you use it within a component's rendering logic, it may lead to hydration mismatches. It is recommended to call this function only inside lifecycle hooks that run exclusively on the client (e.g., `,c.jsx(t.code,{children:`onMounted`}),` in Vue or `,c.jsx(t.code,{children:`useEffect`}),` in React).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parentElement?: Element | DocumentFragment | null`}),` — The parent DOM node (`,c.jsx(t.code,{children:`Element`}),` or `,c.jsx(t.code,{children:`DocumentFragment`}),`) into which the new node will be inserted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tagName: string = 'div'`}),` — A string specifying the type of element to create (defaults to `,c.jsx(t.code,{children:`'div'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Partial<T> | Record<string, unknown> | ((element: T) => void) | null`}),` — An object containing attributes and properties for the element (e.g., `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`className`}),`, event listeners), or a callback function for custom processing of the element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`referenceElement?: Node | null`}),` — The node before which the new `,c.jsx(t.code,{children:`element`}),` is inserted. If omitted (or `,c.jsx(t.code,{children:`null`}),`), the element is appended as the last child of the parent (`,c.jsx(t.code,{children:`appendChild`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Function-valued entries in the `,c.jsx(t.code,{children:`options`}),` object are evaluated immediately as factories. To assign a function itself, such as an event handler, wrap it in another function: `,c.jsx(t.code,{children:`onclick: () => handler`}),`. Inside the `,c.jsx(t.code,{children:`options`}),` initializer callback, assign the handler directly: `,c.jsx(t.code,{children:`element.onclick = handler`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`T | undefined`}),` — The created HTML element, or `,c.jsx(t.code,{children:`undefined`}),` if the DOM is not available.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createElement } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};