import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesConvector - Semantic Token Transformer`}),`
`,c.jsx(n.h1,{id:`propertiesconvector-class`,children:`PropertiesConvector Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesConvector`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesConvector`}),` class is a specialized static utility designed to handle complex semantic transformations of design tokens. It acts as a dispatcher for the token processing engine, identifying specific property types (like colors, shadows, or typography) and applying specialized conversion logic to Ensure raw data is normalized into usable design system structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Semantic Dispatching`}),` — Automatically routes tokens to specialized convectors based on their `,c.jsx(n.code,{children:`type`}),` metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Traversal`}),` — Deeply traverses nested property objects to ensure all child tokens are processed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Specialized Converters`}),` — Integrates dedicated logic for `,c.jsx(n.code,{children:`color`}),`, `,c.jsx(n.code,{children:`boxShadow`}),`, `,c.jsx(n.code,{children:`fontFamilies`}),`, and `,c.jsx(n.code,{children:`typography`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`In-Place Transformation`}),` — Modifies property objects directly to maintain structural integrity during the build process.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As a static utility class, `,c.jsx(n.code,{children:`PropertiesConvector`}),` does not require instantiation. Its primary function is accessed directly.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Transform a set of raw properties
PropertiesConvector.to(rawProperties)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`transformation`,children:`Transformation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(properties): void`}),` — Recursively processes a property list, applying type-specific transformations to each item.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-conversion-dispatch-flow`,children:`The Conversion Dispatch Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesConvector`}),` manages the transformation lifecycle through a recursive matching strategy:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Detection`}),`: For each item in the provided property cluster, it checks if a corresponding convector exists in its internal registry (e.g., matching `,c.jsx(n.code,{children:`color`}),` to `,c.jsx(n.code,{children:`convectorColor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Specialized Execution`}),`: If a match is found, the specific convector logic is executed on the item, transforming its raw values into finalized formats.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Branching`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`If the item has a `,c.jsx(n.code,{children:`value`}),` that is an object, it recursively calls `,c.jsx(n.code,{children:`to()`}),` on that object.`]}),`
`,c.jsx(n.li,{children:`If the item itself is an object without a recognized type, it continues the traversal to find nested tokens.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Integrity`}),`: The process ensures that complex structures (like typography maps or multi-layered shadows) are fully resolved before the next stage of the pipeline.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};