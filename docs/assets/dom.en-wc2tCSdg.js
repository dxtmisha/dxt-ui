import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/11. DOM & Elements`}),`
`,c.jsx(n.h1,{id:`dom--elements`,children:`DOM & Elements`}),`
`,c.jsx(n.p,{children:`A set of utilities for simplifying work with the DOM tree. Includes methods for safe element lookup, dynamic node creation with attributes, smart scrolling, and checking object states within the browser environment.`}),`
`,c.jsx(n.h2,{id:`retrieval-and-lookup`,children:`Retrieval and Lookup`}),`
`,c.jsx(n.p,{children:`Functions for extracting elements by selectors or references with automatic runtime environment checks.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { getElement, domQuerySelector } from '@dxtmisha/functional-basic'

// 1. Get an element by selector or reference
const container = getElement('#app')

// 2. Safe element lookup by CSS selector
const button = domQuerySelector('.btn-submit')
`})}),`
`,c.jsx(n.h2,{id:`creation-and-attributes`,children:`Creation and Attributes`}),`
`,c.jsx(n.p,{children:`A convenient way to generate HTML structures and manage their properties without using bulky native APIs.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { createElement, setElementItem } from '@dxtmisha/functional-basic'

// 1. Create a div element inside #app with attributes
const el = createElement(document.getElementById('app'), 'div', {
  className: 'p-4 active',
  innerHTML: '<span>Hello World</span>',
  id: 'dynamic-node'
})

// 2. Set/update element properties
setElementItem(el, 'title', 'Hover tooltip')
`})}),`
`,c.jsx(n.h2,{id:`navigation-and-scrolling`,children:`Navigation and Scrolling`}),`
`,c.jsx(n.p,{children:`Utilities for managing container scrolling and ensuring element visibility.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { goScrollTo, goScrollSmooth } from '@dxtmisha/functional-basic'

const list = getElement('.scroll-container')
const item = getElement('.target-item')

// 1. Scroll container to a specific element
goScrollTo(list, item, 'smooth')

// 2. Smooth scroll the page to the element
goScrollSmooth(item)
`})}),`
`,c.jsx(n.h2,{id:`state-checks`,children:`State Checks`}),`
`,c.jsx(n.p,{children:`Helper functions for determining element types and their presence in the current document.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { isAutofillElement, isAutofillEvent, isInDom, isElementVisible, isInput } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};