import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesKeys - Key Semantic Transformer`}),`
`,c.jsx(n.h1,{id:`propertieskeys-class`,children:`PropertiesKeys Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesKeys`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesKeys`}),` class is a specialized static utility designed to parse and transform the semantic meaning of design token keys. It acts as the "grammatical engine" for property names, distinguishing between functional data keys and architectural metadata keys. By providing mechanisms for normalization, type-aware prefixing, and special symbol detection, it ensures that token keys remain consistent and predictable regardless of their source format (JSON, SCSS, or internal state).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Identification`}),` — Detects protected system keys like `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`type`}),`, and underscored internal properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Normalization`}),` — Automatically strips architectural symbols (like `,c.jsx(n.code,{children:`=`}),` or `,c.jsx(n.code,{children:`|`}),`) to extract the pure semantic name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Casing Orchestration`}),` — Integrates with `,c.jsx(n.code,{children:`toCamelCase`}),` to maintain consistent naming conventions across the token tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Aware Re-keying`}),` — Dynamically transforms keys based on their category (e.g., prepending `,c.jsx(n.code,{children:`media-`}),` to media tokens or `,c.jsx(n.code,{children:`container-`}),` to container queries).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SCSS Compatibility`}),` — Handles special formatting for SCSS-compatible keys, including leading ampersands.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As a static utility class, `,c.jsx(n.code,{children:`PropertiesKeys`}),` does not require instantiation and is ready to use upon import.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Check if a key is a metadata field
const isReserved = PropertiesKeys.isSpecialKey('type')

// Resolve a clean semantic name
const cleanName = PropertiesKeys.getName('=primary-color')
// Returns: "primaryColor"
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSeparator(name): boolean`}),` — checks if name is a token structure separator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSpecialKey(key): boolean`}),` — checks if the key is a reserved system metadata field.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFull(name): boolean`}),` — determines if the name is an absolute/complete definition.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name, camelCase?): string`}),` — normalizes a key by stripping prefixes and optionally applying camelCase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reKey(key, type?): string`}),` — transforms a key based on its architectural type (media, container, scss, etc.).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-key-transformation-pipeline`,children:`The Key Transformation Pipeline`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesKeys`}),` manages the translation logic between raw input formats and standardized internal tokens:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Semantic Extraction`}),`: When `,c.jsx(n.code,{children:`getName()`}),` is called, the class uses `,c.jsx(n.code,{children:`PropertiesTypes`}),` regex triggers to identify and remove control symbols (like `,c.jsx(n.code,{children:`=`}),` which signifies an immutable value).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Contextual Prefixing`}),`: In the `,c.jsx(n.code,{children:`reKey()`}),` flow, the class checks the `,c.jsx(n.code,{children:`_type`}),` of the token. If it identifies a `,c.jsx(n.code,{children:`media`}),` type, it intelligently ensures the key reflects this role (e.g., `,c.jsx(n.code,{children:`desktop`}),` becomes `,c.jsx(n.code,{children:`mediaDesktop`}),`), avoiding redundant prefixes if they already exist.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Internal State Protection`}),`: The `,c.jsx(n.code,{children:`isSpecialKey()`}),` check is crucial for traversal engines; it prevents the processing of internal machinery (keys starting with `,c.jsx(n.code,{children:`_`}),`) as if they were actual user-defined design tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Platform Adaptation`}),`: For SCSS generation, the class specifically handles prefixing with `,c.jsx(n.code,{children:`&`}),`, allowing design tokens to be directly usable in nested style declarations.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};