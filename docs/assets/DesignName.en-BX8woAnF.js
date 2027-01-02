import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignName`}),`
`,c.jsx(t.h1,{id:`designname-class`,children:`DesignName Class`}),`
`,c.jsxs(t.p,{children:[`BEM naming helper for design components. The constructor splits `,c.jsx(t.code,{children:`design.component`}),` at the first two segments, normalizes each segment, and caches the design and component class names.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cached names`}),` — independent naming state for each instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`BEM helpers`}),` — modifiers use `,c.jsx(t.code,{children:`--`}),`; elements use `,c.jsx(t.code,{children:`__`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CSS variables`}),` — system custom properties use the `,c.jsx(t.code,{children:`-sys-`}),` segment.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(name: string)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Design-prefixed component name, such as d1.button.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Name arguments may include numbers and `,c.jsx(t.code,{children:`undefined`}),`. They are joined without filtering; `,c.jsx(t.code,{children:`0`}),` is retained and `,c.jsx(t.code,{children:`undefined`}),` produces an empty segment. With no segments, the separator suffix remains. Each source segment uses `,c.jsx(t.code,{children:`toCamelCase`}),`; for example, `,c.jsx(t.code,{children:`d1.buttonGroup`}),` becomes `,c.jsx(t.code,{children:`d1-buttonGroup`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'

const naming = /*#__PURE__*/ new DesignName('d1.buttonGroup')
naming.getName() // 'd1-buttonGroup'
naming.getStatusClass('size', 0) // 'd1-buttonGroup--size--0'
naming.getSubClass('label') // 'd1-buttonGroup__label'
naming.getStyle('width') // '--d1-buttonGroup-sys-width'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`base-names`,children:`Base names`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDesign(): string`}),` — Returns the first normalized name segment.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Returns the normalized component class name.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bem-and-css-variables`,children:`BEM and CSS variables`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStatusClass(...names: (string | number | undefined)[]): string`}),` — Joins modifier segments using `,c.jsx(t.code,{children:`--`}),` after the component name.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSubClass(...names: (string | number | undefined)[]): string`}),` — Joins element segments using `,c.jsx(t.code,{children:`__`}),` after the component name.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStyle(...names: (string | number | undefined)[]): string`}),` — Builds a CSS custom property name with the `,c.jsx(t.code,{children:`--`}),` prefix and `,c.jsx(t.code,{children:`-sys-`}),` namespace.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};