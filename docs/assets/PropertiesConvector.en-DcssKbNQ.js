import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesConvector - Semantic Token Transformer`}),`
`,c.jsx(t.h1,{id:`propertiesconvector-class`,children:`PropertiesConvector Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesConvector`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesConvector`}),` class is a specialized static utility designed to handle complex semantic transformations of design tokens. It acts as a dispatcher for the token processing engine, identifying specific property types (like colors, shadows, or typography) and applying specialized conversion logic to Ensure raw data is normalized into usable design system structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Semantic Dispatching`}),` — Automatically routes tokens to specialized convectors based on their `,c.jsx(t.code,{children:`type`}),` metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Traversal`}),` — Deeply traverses nested property objects to ensure all child tokens are processed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specialized Converters`}),` — Integrates dedicated logic for `,c.jsx(t.code,{children:`color`}),`, `,c.jsx(t.code,{children:`boxShadow`}),`, `,c.jsx(t.code,{children:`fontFamilies`}),`, and `,c.jsx(t.code,{children:`typography`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`In-Place Transformation`}),` — Modifies property objects directly to maintain structural integrity during the build process.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As a static utility class, `,c.jsx(t.code,{children:`PropertiesConvector`}),` does not require instantiation. Its primary function is accessed directly.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Transform a set of raw properties
PropertiesConvector.to(rawProperties)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`transformation`,children:`Transformation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(properties): void`}),` — Recursively processes a property list, applying type-specific transformations to each item.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-conversion-dispatch-flow`,children:`The Conversion Dispatch Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesConvector`}),` manages the transformation lifecycle through a recursive matching strategy:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Detection`}),`: For each item in the provided property cluster, it checks if a corresponding convector exists in its internal registry (e.g., matching `,c.jsx(t.code,{children:`color`}),` to `,c.jsx(t.code,{children:`convectorColor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specialized Execution`}),`: If a match is found, the specific convector logic is executed on the item, transforming its raw values into finalized formats.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Branching`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`If the item has a `,c.jsx(t.code,{children:`value`}),` that is an object, it recursively calls `,c.jsx(t.code,{children:`to()`}),` on that object.`]}),`
`,c.jsx(t.li,{children:`If the item itself is an object without a recognized type, it continues the traversal to find nested tokens.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Integrity`}),`: The process ensures that complex structures (like typography maps or multi-layered shadows) are fully resolved before the next stage of the pipeline.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};