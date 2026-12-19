import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignConstructors - Design Constructors Manager`}),`
`,c.jsx(n.h1,{id:`designconstructors-class`,children:`DesignConstructors Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignConstructors`}),` class serves as a high-level orchestrator for managing all component constructors within the design system. It handles bulk operations, such as updating all existing constructors at once, and manages the consolidation of component styles into the global library exports.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bulk Lifecycle Management`}),` — Can trigger updates for all components in the `,c.jsx(n.code,{children:`constructors`}),` directory or target a specific one.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Management`}),` — Automatically clears property caches before starting the generation process to ensure data freshity.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Style Consolidation`}),` — Scans all components and generates a centralized SCSS entry point for the global library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Directory Discovery`}),` — Automatically identifies all component constructors located in the system's source path.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`To initialize the manager, use the constructor. If a name is provided, operations will be restricted to that specific component.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Optional unique identifier of a component to process.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignConstructors } from '@dxtmisha/scripts'

// Manager for all constructors
const manager = new DesignConstructors()
manager.make()

// Manager for a specific component
const buttonManager = new DesignConstructors('button')
buttonManager.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Starts the generation or update process for one or all identified constructors and refreshes global styles.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponents(): string[]`}),` — Returns a list of all component identifiers found in the constructors directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentsStyle(): string[]`}),` — Returns an array of SCSS `,c.jsx(n.code,{children:`@forward`}),` statements for all registered components.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`global-style-generation`,children:`Global Style Generation`}),`
`,c.jsxs(n.p,{children:[`One of the primary responsibilities of this class is maintaining the `,c.jsx(n.code,{children:`style.scss`}),` file in the library root. The `,c.jsx(n.code,{children:`makeStyle()`}),` method performs the following:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scanning`}),`: It retrieves a list of all components via `,c.jsx(n.code,{children:`getComponents()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Mapping`}),`: It constructs `,c.jsx(n.code,{children:`@forward`}),` rules pointing to each component's individual style file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Writing`}),`: It writes these rules into the centralized `,c.jsx(n.code,{children:`packages/library/style.scss`}),` file, ensuring that the entire design system's styles are accessible through a single import.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`execution-workflow`,children:`Execution Workflow`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is called, the class follows this sequence:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cleanup`}),`: It clears the `,c.jsx(n.code,{children:`PropertiesCache`}),` to prevent stale data from affecting the output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Delegation`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`If a `,c.jsx(n.code,{children:`name`}),` was provided during initialization, it creates a new `,c.jsx(n.code,{children:`DesignConstructor`}),` for that component and calls its `,c.jsx(n.code,{children:`make()`}),` method.`]}),`
`,c.jsxs(n.li,{children:[`If no `,c.jsx(n.code,{children:`name`}),` was provided, it iterates through all discovered components, creating a `,c.jsx(n.code,{children:`DesignConstructor`}),` for each and triggering their updates.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consolidation`}),`: Finally, it calls `,c.jsx(n.code,{children:`makeStyle()`}),` to synchronize the global style exports with the current component list.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};