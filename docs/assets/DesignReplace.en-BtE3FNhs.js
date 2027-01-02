import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignReplace - Template Transformation Engine`}),`
`,c.jsx(t.h1,{id:`designreplace-class`,children:`DesignReplace Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignReplace`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignReplace`}),` class is the core engine for transforming raw file templates into project-ready source code. It uses a specialized marking system to identify sections of text that should be dynamically replaced with component names, property definitions, types, or styling logic derived from the component's `,c.jsx(t.code,{children:`DesignStructure`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Label Resolution`}),` — Identifies and replaces text blocks bounded by specific comments (e.g., `,c.jsx(t.code,{children:`// :type`}),` or `,c.jsx(t.code,{children:`<!-- :props -->`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context-Aware Naming`}),` — Automatically transforms generic placeholders like `,c.jsx(t.code,{children:`[project]`}),`, `,c.jsx(t.code,{children:`[design]`}),`, and `,c.jsx(t.code,{children:`[component]`}),` based on configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Injection`}),` — Generates complex TypeScript type unions and interfaces directly from property metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Value Mapping`}),` — Resolves and injects default values for properties into object literals or constructor arguments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Conditional Class Generation`}),` — Produces optimized Vue/TS class binding objects and CSS selector mappings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Normalization`}),` — Automatically resolves relative import paths based on the target file's location in the project tree.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize a replacement engine, pass the component's data structure, the target mark identifier, and the template string.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`structure: DesignStructure`}),` — The source of truth for component metadata and structural rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mark: string`}),` — The primary label used in templates to identify components (e.g., `,c.jsx(t.code,{children:`'button'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sample: string`}),` — The text content of the template to be modified.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const engine = new DesignReplace(structure, 'button', templateContent)
engine.replaceName().replaceType()
const output = engine.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getRoot(): string`}),` — returns the relative root import path.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): string`}),` — Returns the final version of the template after all transformations.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNameFile(name: string): string`}),` — Processes a filename or string to replace project-level placeholders.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceName(): this`}),` — Replaces the primary component name marks throughout the template.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replacePath(): this`}),` — Fixes relative paths (`,c.jsx(t.code,{children:`../../../`}),`) to point to the correct project root location.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceMark(name: string, data: string[], end = ''): this`}),` — Performs block replacement for a specific label by injecting an array of strings.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`replaceOnce(name?: string, removeReplacement?: boolean | Function): this`}),` — Handles single-use replacement markers (`,c.jsx(t.code,{children:`.once`}),`).`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`property--type-automation`,children:`Property & Type Automation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceType(constructor?: string): this`}),` — Generates and injects TypeScript types for all component properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceDefault(): this`}),` — Injects default values for properties into the template.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceProps(): this`}),` — Generates Vue-style property definition objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacePropsValues(): this`}),` — Creates arrays of allowed values for properties (enums/unions).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`styling--classes`,children:`Styling & Classes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceClasses(template?: Function, end = ''): this`}),` — Generates a list of available CSS classes based on the structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceClassesValues(): this`}),` — Produces dynamic class binding logic for logic implementation files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceStylesValues(): this`}),` — Maps component properties to CSS custom variables (CSS Variables).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaceConstructorClasses(): this`}),` — Specialized class generator for component constructors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-marking-system`,children:`The Marking System`}),`
`,c.jsx(t.p,{children:`The engine scans for specific comment patterns to identify where to inject code. It supports multiple comment styles:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Inline Logic`}),`: `,c.jsx(t.code,{children:`// :label data`}),` or `,c.jsx(t.code,{children:`/* :label */ content /* :label.end */`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Template Comments`}),`: `,c.jsx(t.code,{children:`<!-- :label --> content <!-- :label.end -->`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Property Specificity`}),`: `,c.jsx(t.code,{children:`:label.propertyName.none`}),` (used to exclude specific properties from a block).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`transformation-flow`,children:`Transformation Flow`}),`
`,c.jsxs(t.p,{children:[`When a replacement method like `,c.jsx(t.code,{children:`replaceType()`}),` is called, the class:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scans`}),`: Locates the start and end markers for the `,c.jsx(t.code,{children:`type`}),` label.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consults Structure`}),`: Iterates over the properties in the provided `,c.jsx(t.code,{children:`DesignStructure`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Resolves Logic`}),`: Determines the correct TypeScript syntax for each property based on its value type (boolean, string, or union).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Injects`}),`: Replaces the content between the markers with the new generated code, maintaining original indentation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};