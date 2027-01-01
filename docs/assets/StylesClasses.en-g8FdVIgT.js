import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesClasses - Base Class Generator`}),`
`,c.jsx(t.h1,{id:`stylesclasses-class`,children:`StylesClasses Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesClasses`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesClasses`}),` class is responsible for generating base CSS classes from design properties. It filters the property list for categories like `,c.jsx(t.code,{children:`class`}),` and `,c.jsx(t.code,{children:`theme`}),` and creates individual class structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Category Filtering`}),` — Specifically targets properties categorized as `,c.jsx(t.code,{children:`class`}),` or `,c.jsx(t.code,{children:`theme`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Class Generation`}),` — Creates a dictionary of SCSS blocks, where each key is a class name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dependency Orchestration`}),` — Uses `,c.jsx(t.code,{children:`StylesProperties`}),` to generate the internal style rules (properties, mixins, etc.) for each class.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Import Management`}),` — Automatically includes necessary SCSS `,c.jsx(t.code,{children:`@use`}),` directives to link the generated class files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`StylesClasses(items)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — an object for working with the list of design properties.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize PropertiesItems
const items = new PropertiesItems(designData)

// 2. Initialize StylesClasses
const generator = new StylesClasses(items)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): StylesClassesItem`}),` — The main entry point. Processes the property list and returns an object containing the list of required imports and the generated class content.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`stylesclassesitem`,children:`StylesClassesItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — An array of SCSS `,c.jsx(t.code,{children:`@use`}),` statements for the generated class files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classes: Record<string, string[]>`}),` — A dictionary where each key is a class name and the value is an array of strings representing the SCSS content of that class.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};