import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getAttributes - Get element attributes`}),`
`,c.jsx(t.h1,{id:`getattributes`,children:c.jsx(t.code,{children:`getAttributes`})}),`
`,c.jsx(t.p,{children:`Extracts all attributes of a DOM element, including SVG elements, and returns a simple key-value object. The element can be passed directly or located by a CSS selector.`}),`
`,c.jsxs(t.p,{children:[`The function uses `,c.jsx(t.code,{children:`getElement`}),` to find the target node. If the element is not found or an empty argument is passed, it returns an empty object `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Passing `,c.jsx(t.code,{children:`window`}),` reads attributes from `,c.jsx(t.code,{children:`document.body`}),`. Attribute values remain strings, including empty boolean attributes; a missing value is represented by `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — A DOM element, Window object, a CSS selector string to find it, or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Record<string, string | undefined>`}),` — An object where the keys are attribute names (e.g., `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`class`}),`, `,c.jsx(t.code,{children:`data-value`}),`), and the values are their contents.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getAttributes } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};