import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesTool - Property Utilities`}),`
`,c.jsx(t.h1,{id:`propertiestool-class`,children:`PropertiesTool Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesTool`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesTool`}),` class provides a set of static utilities for handling component naming, path resolution, and reading design system configuration files. It serves as an auxiliary tool for other classes, ensuring consistency in naming conventions and providing efficient access to file resources.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Naming Standardization`}),` — generates consistent component and CSS class names (camelCase).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constructor Logic`}),` — includes functionality for identifying and loading base constructor properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Integration`}),` — provides efficient reading of property files through a caching system.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Configuration`}),` — retrieves active design identifiers directly from environment settings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class provides only static methods, so creating an instance via `,c.jsx(t.code,{children:`new`}),` is not required.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Direct call to static methods
const isConst = PropertiesTool.isConstructor('basic')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`isconstructor`,children:c.jsx(t.code,{children:`isConstructor`})}),`
`,c.jsx(t.p,{children:`Checks if the provided design name matches the system's constructor key. This is essential for separating base meta-properties from specific theme-related properties.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — the design name to verify.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the design is a constructor.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesTool.isConstructor('dxt.constructor');
// Result: true
`})}),`
`,c.jsx(t.h3,{id:`getdesigns`,children:c.jsx(t.code,{children:`getDesigns`})}),`
`,c.jsx(t.p,{children:`Returns a list of design identifiers available in the current environment. This list includes the system constructor and the design specified in the project's primary configuration.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string[]`}),` — an array of design names.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const list = PropertiesTool.getDesigns();
// Result: ['dxt.constructor', 'my-project-design']
`})}),`
`,c.jsx(t.h3,{id:`getcomponentname`,children:c.jsx(t.code,{children:`getComponentName`})}),`
`,c.jsxs(t.p,{children:[`Generates a normalized component name string by combining the design name and the component name. The component name is automatically converted to `,c.jsx(t.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — the design name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` (optional) — the component name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — the generated name (e.g., `,c.jsx(t.code,{children:`designName-componentName`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const name = PropertiesTool.getComponentName('basic', 'button-primary');
// Result: "basic-buttonPrimary"
`})}),`
`,c.jsx(t.h3,{id:`getclassname`,children:c.jsx(t.code,{children:`getClassName`})}),`
`,c.jsxs(t.p,{children:[`Similar to `,c.jsx(t.code,{children:`getComponentName`}),`, but returns a string formatted as a CSS class selector (starting with a dot).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — the design name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` (optional) — the component name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — a CSS class string.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const selector = PropertiesTool.getClassName('basic', 'button');
// Result: ".basic-button"
`})}),`
`,c.jsx(t.h3,{id:`readfile`,children:c.jsx(t.code,{children:`readFile`})}),`
`,c.jsxs(t.p,{children:[`Reads and returns a list of properties (tokens) from the file system. For the constructor, it returns a copy of base properties from `,c.jsx(t.code,{children:`properties.json`}),`; for others, it reads the property file via the system cache.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`design: string`}),` — the design name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[] | undefined`}),` — the directory path containing the file.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyList | undefined`}),` — a property object or `,c.jsx(t.code,{children:`undefined`}),` if the path is not provided.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = PropertiesTool.readFile('basic', ['src', 'theme', 'settings', 'button']);
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-name-resolution-mechanism`,children:`The Name Resolution Mechanism`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Case Transformation`}),`: All input component names undergo `,c.jsx(t.code,{children:`toCamelCase`}),` before being merged.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefixing`}),`: Public methods always prepend the design name, preventing style collisions when using multiple themes simultaneously.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Reading`}),`: When reading files via `,c.jsx(t.code,{children:`readFile`}),` for the constructor, deep copying (`,c.jsx(t.code,{children:`copyObject`}),`) is used to prevent accidental mutation of global base settings by other tools.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`generating-a-css-class-for-a-dynamic-component`,children:`Generating a CSS Class for a Dynamic Component`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const design = 'basic'
const component = 'input-field'

const className = PropertiesTool.getClassName(design, component)
// Result: .basic-inputField
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};