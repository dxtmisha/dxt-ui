import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesClasses - Base Class Generator`}),`
`,c.jsx(n.h1,{id:`stylesclasses-class`,children:`StylesClasses Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`StylesClasses`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StylesClasses`}),` class is responsible for generating base CSS classes from design properties. It filters the property list for categories like `,c.jsx(n.code,{children:`class`}),` and `,c.jsx(n.code,{children:`theme`}),` and creates individual class structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Category Filtering`}),` — Specifically targets properties categorized as `,c.jsx(n.code,{children:`class`}),` or `,c.jsx(n.code,{children:`theme`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Class Generation`}),` — Creates a dictionary of SCSS blocks, where each key is a class name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dependency Orchestration`}),` — Uses `,c.jsx(n.code,{children:`StylesProperties`}),` to generate the internal style rules (properties, mixins, etc.) for each class.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Import Management`}),` — Automatically includes necessary SCSS `,c.jsx(n.code,{children:`@use`}),` directives to link the generated class files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`StylesClasses(items)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — an object for working with the list of design properties.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize PropertiesItems
const items = new PropertiesItems(designData)

// 2. Initialize StylesClasses
const generator = new StylesClasses(items)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): StylesClassesItem`}),` — The main entry point. Processes the property list and returns an object containing the list of required imports and the generated class content.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`stylesclassesitem`,children:`StylesClassesItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string[]`}),` — An array of SCSS `,c.jsx(n.code,{children:`@use`}),` statements for the generated class files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classes: Record<string, string[]>`}),` — A dictionary where each key is a class name and the value is an array of strings representing the SCSS content of that class.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};