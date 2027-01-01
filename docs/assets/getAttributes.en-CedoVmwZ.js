import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getAttributes - Get element attributes`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};