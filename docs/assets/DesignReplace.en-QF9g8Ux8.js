import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignReplace - Template Transformation Engine`}),`
`,c.jsx(n.h1,{id:`designreplace-class`,children:`DesignReplace Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignReplace`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignReplace`}),` class is the core engine for transforming raw file templates into project-ready source code. It uses a specialized marking system to identify sections of text that should be dynamically replaced with component names, property definitions, types, or styling logic derived from the component's `,c.jsx(n.code,{children:`DesignStructure`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Label Resolution`}),` — Identifies and replaces text blocks bounded by specific comments (e.g., `,c.jsx(n.code,{children:`// :type`}),` or `,c.jsx(n.code,{children:`<!-- :props -->`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context-Aware Naming`}),` — Automatically transforms generic placeholders like `,c.jsx(n.code,{children:`[project]`}),`, `,c.jsx(n.code,{children:`[design]`}),`, and `,c.jsx(n.code,{children:`[component]`}),` based on configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Injection`}),` — Generates complex TypeScript type unions and interfaces directly from property metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Value Mapping`}),` — Resolves and injects default values for properties into object literals or constructor arguments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Conditional Class Generation`}),` — Produces optimized Vue/TS class binding objects and CSS selector mappings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Normalization`}),` — Automatically resolves relative import paths based on the target file's location in the project tree.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize a replacement engine, pass the component's data structure, the target mark identifier, and the template string.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`structure: DesignStructure`}),` — The source of truth for component metadata and structural rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mark: string`}),` — The primary label used in templates to identify components (e.g., `,c.jsx(n.code,{children:`'button'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sample: string`}),` — The text content of the template to be modified.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const engine = new DesignReplace(structure, 'button', templateContent)
engine.replaceName().replaceType()
const output = engine.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getRoot(): string`}),` — returns the relative root import path.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): string`}),` — Returns the final version of the template after all transformations.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNameFile(name: string): string`}),` — Processes a filename or string to replace project-level placeholders.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replaceName(): this`}),` — Replaces the primary component name marks throughout the template.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replacePath(): this`}),` — Fixes relative paths (`,c.jsx(n.code,{children:`../../../`}),`) to point to the correct project root location.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replaceMark(name: string, data: string[], end = ''): this`}),` — Performs block replacement for a specific label by injecting an array of strings.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`replaceOnce(name?: string, removeReplacement?: boolean | Function): this`}),` — Handles single-use replacement markers (`,c.jsx(n.code,{children:`.once`}),`).`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`property--type-automation`,children:`Property & Type Automation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceType(constructor?: string): this`}),` — Generates and injects TypeScript types for all component properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceDefault(): this`}),` — Injects default values for properties into the template.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceProps(): this`}),` — Generates Vue-style property definition objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacePropsValues(): this`}),` — Creates arrays of allowed values for properties (enums/unions).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`styling--classes`,children:`Styling & Classes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceClasses(template?: Function, end = ''): this`}),` — Generates a list of available CSS classes based on the structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceClassesValues(): this`}),` — Produces dynamic class binding logic for logic implementation files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceStylesValues(): this`}),` — Maps component properties to CSS custom variables (CSS Variables).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaceConstructorClasses(): this`}),` — Specialized class generator for component constructors.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-marking-system`,children:`The Marking System`}),`
`,c.jsx(n.p,{children:`The engine scans for specific comment patterns to identify where to inject code. It supports multiple comment styles:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inline Logic`}),`: `,c.jsx(n.code,{children:`// :label data`}),` or `,c.jsx(n.code,{children:`/* :label */ content /* :label.end */`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Template Comments`}),`: `,c.jsx(n.code,{children:`<!-- :label --> content <!-- :label.end -->`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Property Specificity`}),`: `,c.jsx(n.code,{children:`:label.propertyName.none`}),` (used to exclude specific properties from a block).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`transformation-flow`,children:`Transformation Flow`}),`
`,c.jsxs(n.p,{children:[`When a replacement method like `,c.jsx(n.code,{children:`replaceType()`}),` is called, the class:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scans`}),`: Locates the start and end markers for the `,c.jsx(n.code,{children:`type`}),` label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consults Structure`}),`: Iterates over the properties in the provided `,c.jsx(n.code,{children:`DesignStructure`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Resolves Logic`}),`: Determines the correct TypeScript syntax for each property based on its value type (boolean, string, or union).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Injects`}),`: Replaces the content between the markers with the new generated code, maintaining original indentation.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};