import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FormattedDesignAbstract - Base design of formatted values`}),`
`,c.jsx(n.h1,{id:`formatteddesignabstract-class`,children:`FormattedDesignAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FormattedDesignAbstract`}),` class extends `,c.jsx(n.code,{children:`DesignConstructorAbstract`}),` and `,c.jsxs(n.strong,{children:[`renders a formatted string in a `,c.jsx(n.code,{children:`span`})]}),`, keeping the injected formatter and the root bindings. It is the base of the `,c.jsx(n.code,{children:`Formatted*`}),` designs such as `,c.jsx(n.code,{children:`FormattedUnit`}),` and `,c.jsx(n.code,{children:`FormattedPlural`}),`.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`protected constructor(name, props, options, ItemConstructor)`}),` — `,c.jsx(n.code,{children:`ItemConstructor`}),` is the formatter class; it must provide a string `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly item: Formatter`}),` — formatter instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initRender(): VNode`}),` — renders the value and forwards the attributes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsxs(n.p,{children:[`A new formatted component passes its formatter class to the base constructor from its own `,c.jsx(n.code,{children:`Design`}),` class.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};