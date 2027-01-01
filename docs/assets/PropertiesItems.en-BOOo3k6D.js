import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesItems - Property Tree Coordinator`}),`
`,c.jsx(n.h1,{id:`propertiesitems-class`,children:`PropertiesItems Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesItems`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesItems`}),` class acts as the central coordinator for navigating and searching through complex design property trees. It provides a high-level abstraction layer that hides the intricacies of tree traversal, index decoding, and design-specific filtering. Whether you need to find a specific token by its dotted path, perform a global search across categories, or execute deep recursive operations, `,c.jsx(n.code,{children:`PropertiesItems`}),` serves as the primary engine for property discovery.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design Focusing`}),` — Allows filtering the entire property interaction scope to a single design theme or component cluster.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Metadata Resolution`}),` — Translates simple index strings (e.g., `,c.jsx(n.code,{children:`theme.colors.primary`}),`) into comprehensive info objects with full parental context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Traversal Engine`}),` — Provides consistent `,c.jsx(n.code,{children:`each`}),` and `,c.jsx(n.code,{children:`find`}),` mechanisms for both shallow and deep recursive exploration of the token hierarchy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Semantic Translation`}),` — Automatically handles path normalization, kebab-to-camelCase conversion, and support for special link symbols like `,c.jsx(n.code,{children:`?`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Category & Variable Filtering`}),` — Includes optimized search methods to extract subsets of tokens based on their functional category or variable type.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`PropertiesItems(properties)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — full property list (token tree) to be managed.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize the manager with the token tree
const manager = new PropertiesItems(allTokenData)

// 2. (Optional) Focus the environment on a specific design
manager.setFocusDesign('my-theme')

// 3. Retrieve the filtered structure
const currentTokens = manager.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertyList`}),` — returns the current property tree (supports focus filtering).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesigns(): string[]`}),` — returns the list of available design names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(index): PropertyItem`}),` — retrieves a specific property record by index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(index): PropertyItemsItem`}),` — resolves full metadata and parent hierarchy for an index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeys(index): string[]`}),` — decodes path string into normalized key segments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name, item): string`}),` — returns the display property name respecting renames.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getReName(name, item): string`}),` — returns renamed property identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentsName(parents, variable?): string[]`}),` — returns parent category names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMedia(): PropertyItemsMedia`}),` — returns media queries and breakpoints map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLink(design, component, value): string`}),` — resolves design token link.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkToName(design, component, value): void`}),` — binds token to property name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkToValue(design, component, value): void`}),` — binds token to property value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkForName(design, component, value): void`}),` — resolves link for property name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLinkByDesign(design, value): string`}),` — resolves link respecting design context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`each(callback, property?): T[]`}),` — performs deep recursive traversal of the property tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`eachMainOnly(callback, property?): T[]`}),` — iterates over primary token properties only.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(callback): PropertyItemsItem[]`}),` — searches records matching custom predicates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findCategory(category): PropertyItemsItem[]`}),` — retrieves tokens belonging to specific functional categories.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findVariable(variable): PropertyItemsItem[]`}),` — searches properties by CSS variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFocusDesign(name, design?): boolean`}),` — checks if property belongs to active design.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFocusDesign(design): this`}),` — scopes operations to a specific design.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(name): void`}),` — saves properties to file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-metadata-discovery--traversal-flow`,children:`The Metadata Discovery & Traversal Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesItems`}),` orchestrates several complex logic flows:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Index Decoding`}),`: When an index like `,c.jsx(n.code,{children:`theme.button-main.color`}),` is requested, it normalizes segments to camelCase and resolves them against the nested `,c.jsx(n.code,{children:`value`}),` objects of the tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Context Management`}),`: During traversal (`,c.jsx(n.code,{children:`each`}),`), the class maintains a `,c.jsx(n.code,{children:`parents`}),` stack, allowing every discovered node to know exactly where it sits in the hierarchy (crucial for generating CSS variables or documentation paths).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design Isolation`}),`: By calling `,c.jsx(n.code,{children:`setFocusDesign()`}),`, users can toggle the "view" of the entire tree. Subsequent calls to `,c.jsx(n.code,{children:`get()`}),` or `,c.jsx(n.code,{children:`each()`}),` will automatically ignore designs that are NOT the focused one or the common `,c.jsx(n.code,{children:`_constructor`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Link Normalization`}),`: Methods like `,c.jsx(n.code,{children:`getLink()`}),` handle the transformation of legacy path symbols (like `,c.jsx(n.code,{children:`??`}),` and `,c.jsx(n.code,{children:`?`}),`) into absolute, fully-qualified property indices by prepending current design and component contexts.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};