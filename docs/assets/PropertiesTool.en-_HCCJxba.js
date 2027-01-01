import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesTool - Property Utilities`}),`
`,c.jsx(n.h1,{id:`propertiestool-class`,children:`PropertiesTool Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesTool`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesTool`}),` class provides a set of static utilities for handling component naming, path resolution, and reading design system configuration files. It serves as an auxiliary tool for other classes, ensuring consistency in naming conventions and providing efficient access to file resources.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Naming Standardization`}),` — generates consistent component and CSS class names (camelCase).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constructor Logic`}),` — includes functionality for identifying and loading base constructor properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Integration`}),` — provides efficient reading of property files through a caching system.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Configuration`}),` — retrieves active design identifiers directly from environment settings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class provides only static methods, so creating an instance via `,c.jsx(n.code,{children:`new`}),` is not required.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Direct call to static methods
const isConst = PropertiesTool.isConstructor('basic')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`isconstructor`,children:c.jsx(n.code,{children:`isConstructor`})}),`
`,c.jsx(n.p,{children:`Checks if the provided design name matches the system's constructor key. This is essential for separating base meta-properties from specific theme-related properties.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — the design name to verify.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the design is a constructor.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesTool.isConstructor('dxt.constructor');
// Result: true
`})}),`
`,c.jsx(n.h3,{id:`getdesigns`,children:c.jsx(n.code,{children:`getDesigns`})}),`
`,c.jsx(n.p,{children:`Returns a list of design identifiers available in the current environment. This list includes the system constructor and the design specified in the project's primary configuration.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`}),` — an array of design names.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const list = PropertiesTool.getDesigns();
// Result: ['dxt.constructor', 'my-project-design']
`})}),`
`,c.jsx(n.h3,{id:`getcomponentname`,children:c.jsx(n.code,{children:`getComponentName`})}),`
`,c.jsxs(n.p,{children:[`Generates a normalized component name string by combining the design name and the component name. The component name is automatically converted to `,c.jsx(n.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — the design name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` (optional) — the component name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — the generated name (e.g., `,c.jsx(n.code,{children:`designName-componentName`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const name = PropertiesTool.getComponentName('basic', 'button-primary');
// Result: "basic-buttonPrimary"
`})}),`
`,c.jsx(n.h3,{id:`getclassname`,children:c.jsx(n.code,{children:`getClassName`})}),`
`,c.jsxs(n.p,{children:[`Similar to `,c.jsx(n.code,{children:`getComponentName`}),`, but returns a string formatted as a CSS class selector (starting with a dot).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — the design name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: string`}),` (optional) — the component name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — a CSS class string.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const selector = PropertiesTool.getClassName('basic', 'button');
// Result: ".basic-button"
`})}),`
`,c.jsx(n.h3,{id:`readfile`,children:c.jsx(n.code,{children:`readFile`})}),`
`,c.jsxs(n.p,{children:[`Reads and returns a list of properties (tokens) from the file system. For the constructor, it returns a copy of base properties from `,c.jsx(n.code,{children:`properties.json`}),`; for others, it reads the property file via the system cache.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design: string`}),` — the design name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[] | undefined`}),` — the directory path containing the file.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PropertyList | undefined`}),` — a property object or `,c.jsx(n.code,{children:`undefined`}),` if the path is not provided.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = PropertiesTool.readFile('basic', ['src', 'theme', 'settings', 'button']);
`})}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-name-resolution-mechanism`,children:`The Name Resolution Mechanism`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Case Transformation`}),`: All input component names undergo `,c.jsx(n.code,{children:`toCamelCase`}),` before being merged.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefixing`}),`: Public methods always prepend the design name, preventing style collisions when using multiple themes simultaneously.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Reading`}),`: When reading files via `,c.jsx(n.code,{children:`readFile`}),` for the constructor, deep copying (`,c.jsx(n.code,{children:`copyObject`}),`) is used to prevent accidental mutation of global base settings by other tools.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`generating-a-css-class-for-a-dynamic-component`,children:`Generating a CSS Class for a Dynamic Component`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const design = 'basic'
const component = 'input-field'

const className = PropertiesTool.getClassName(design, component)
// Result: .basic-inputField
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};