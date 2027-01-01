import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/11. DOM & Elements`}),`
`,c.jsx(r.h1,{id:`dom--elements`,children:`DOM & Elements`}),`
`,c.jsx(r.p,{children:`A set of utilities for simplifying work with the DOM tree. Includes methods for safe element lookup, dynamic node creation with attributes, smart scrolling, and checking object states within the browser environment.`}),`
`,c.jsx(r.h2,{id:`retrieval-and-lookup`,children:`Retrieval and Lookup`}),`
`,c.jsx(r.p,{children:`Functions for extracting elements by selectors or references with automatic runtime environment checks.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { getElement, domQuerySelector } from '@dxtmisha/functional-basic'

// 1. Get an element by selector or reference
const container = getElement('#app')

// 2. Safe element lookup by CSS selector
const button = domQuerySelector('.btn-submit')
`})}),`
`,c.jsx(r.h2,{id:`creation-and-attributes`,children:`Creation and Attributes`}),`
`,c.jsx(r.p,{children:`A convenient way to generate HTML structures and manage their properties without using bulky native APIs.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { createElement, setElementItem } from '@dxtmisha/functional-basic'

// 1. Create a div element inside #app with attributes
const el = createElement(document.getElementById('app'), 'div', {
  className: 'p-4 active',
  innerHTML: '<span>Hello World</span>',
  id: 'dynamic-node'
})

// 2. Set/update element properties
setElementItem(el, 'title', 'Hover tooltip')
`})}),`
`,c.jsx(r.h2,{id:`navigation-and-scrolling`,children:`Navigation and Scrolling`}),`
`,c.jsx(r.p,{children:`Utilities for managing container scrolling and ensuring element visibility.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { goScrollTo, goScrollSmooth } from '@dxtmisha/functional-basic'

const list = getElement('.scroll-container')
const item = getElement('.target-item')

// 1. Scroll container to a specific element
goScrollTo(list, item, 'smooth')

// 2. Smooth scroll the page to the element
goScrollSmooth(item)
`})}),`
`,c.jsx(r.h2,{id:`state-checks`,children:`State Checks`}),`
`,c.jsx(r.p,{children:`Helper functions for determining element types and their presence in the current document.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { isAutofillElement, isAutofillEvent, isInDom, isElementVisible, isInput } from '@dxtmisha/functional-basic'

// 1. Check if an element is mounted in the DOM
if (isInDom(el)) {
  console.log('Element is in the DOM tree')
}

// 2. Check if an element is visible (not hidden by CSS)
if (isElementVisible(el)) {
  console.log('Element is visible to the user')
}

// 3. Check if a node is an input field
if (isInput(el)) {
  el.focus()
}

// 4. Check if an element is currently autofilled by the browser
if (isAutofillElement(el)) {
  console.log('Browser autofill active')
}

// 5. Check if an input event was triggered by browser autofill
el.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Autofill input event')
  }
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};