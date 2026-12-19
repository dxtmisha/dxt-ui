import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/DesignName`}),`
`,c.jsx(n.h1,{id:`designname-class`,children:`DesignName Class`}),`
`,c.jsxs(n.p,{children:[`BEM naming helper for design components. The constructor splits `,c.jsx(n.code,{children:`design.component`}),` at the first two segments, normalizes each segment, and caches the design and component class names.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cached names`}),` — independent naming state for each instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`BEM helpers`}),` — modifiers use `,c.jsx(n.code,{children:`--`}),`; elements use `,c.jsx(n.code,{children:`__`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CSS variables`}),` — system custom properties use the `,c.jsx(n.code,{children:`-sys-`}),` segment.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(name: string)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Design-prefixed component name, such as d1.button.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Name arguments may include numbers and `,c.jsx(n.code,{children:`undefined`}),`. They are joined without filtering; `,c.jsx(n.code,{children:`0`}),` is retained and `,c.jsx(n.code,{children:`undefined`}),` produces an empty segment. With no segments, the separator suffix remains. Each source segment uses `,c.jsx(n.code,{children:`toCamelCase`}),`; for example, `,c.jsx(n.code,{children:`d1.buttonGroup`}),` becomes `,c.jsx(n.code,{children:`d1-buttonGroup`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'

const naming = /*#__PURE__*/ new DesignName('d1.buttonGroup')
naming.getName() // 'd1-buttonGroup'
naming.getStatusClass('size', 0) // 'd1-buttonGroup--size--0'
naming.getSubClass('label') // 'd1-buttonGroup__label'
naming.getStyle('width') // '--d1-buttonGroup-sys-width'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`base-names`,children:`Base names`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDesign(): string`}),` — Returns the first normalized name segment.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Returns the normalized component class name.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bem-and-css-variables`,children:`BEM and CSS variables`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStatusClass(...names: (string | number | undefined)[]): string`}),` — Joins modifier segments using `,c.jsx(n.code,{children:`--`}),` after the component name.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSubClass(...names: (string | number | undefined)[]): string`}),` — Joins element segments using `,c.jsx(n.code,{children:`__`}),` after the component name.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStyle(...names: (string | number | undefined)[]): string`}),` — Builds a CSS custom property name with the `,c.jsx(n.code,{children:`--`}),` prefix and `,c.jsx(n.code,{children:`-sys-`}),` namespace.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};