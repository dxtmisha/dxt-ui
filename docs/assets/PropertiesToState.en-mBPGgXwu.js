import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToState - State Modifier Selector Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestostate-class`,children:`PropertiesToState Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToState`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToState`}),` class processes design token states (of type `,c.jsx(n.code,{children:`PropertyType.state`}),`) and transforms their names into SCSS modifier selectors (like `,c.jsx(n.code,{children:`&--state`}),` or `,c.jsx(n.code,{children:`&.parent--state`}),`). It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State Selector Synthesis`}),` — Generates SCSS class modifier formats (`,c.jsx(n.code,{children:`&--modifier`}),`) representing component visual states.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested State Resolution`}),` — Evaluates parent hierarchy to nest sub-states cleanly within nested modifier scopes (e.g. `,c.jsx(n.code,{children:`&.parent--modifier`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves state selectors to the `,c.jsx(n.code,{children:`032-state`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToState(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`lifecycle--helpers`,children:`Lifecycle & Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to find all variables of type `,c.jsx(n.code,{children:`state`}),` and rewrite their selectors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Formats modifier names, adding BEM modifier formatting (`,c.jsx(n.code,{children:`&--`}),` or `,c.jsx(n.code,{children:`&.parent--`}),`) based on top-level configuration and path ancestors.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};