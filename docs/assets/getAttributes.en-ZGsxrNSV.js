import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getAttributes - Get element attributes`}),`
`,c.jsx(n.h1,{id:`getattributes`,children:c.jsx(n.code,{children:`getAttributes`})}),`
`,c.jsx(n.p,{children:`Extracts all attributes of a DOM element, including SVG elements, and returns a simple key-value object. The element can be passed directly or located by a CSS selector.`}),`
`,c.jsxs(n.p,{children:[`The function uses `,c.jsx(n.code,{children:`getElement`}),` to find the target node. If the element is not found or an empty argument is passed, it returns an empty object `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Passing `,c.jsx(n.code,{children:`window`}),` reads attributes from `,c.jsx(n.code,{children:`document.body`}),`. Attribute values remain strings, including empty boolean attributes; a missing value is represented by `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — A DOM element, Window object, a CSS selector string to find it, or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Record<string, string | undefined>`}),` — An object where the keys are attribute names (e.g., `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`class`}),`, `,c.jsx(n.code,{children:`data-value`}),`), and the values are their contents.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getAttributes } from '@dxtmisha/functional-basic'

// We have an element: <div id="app" class="container" data-theme="dark"></div>

const attributes = getAttributes('#app')
console.log(attributes)
/*
{
  id: 'app',
  class: 'container',
  'data-theme': 'dark'
}
*/
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};