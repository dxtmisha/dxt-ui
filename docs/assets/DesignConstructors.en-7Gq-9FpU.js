import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignConstructors - Design Constructors Manager`}),`
`,c.jsx(t.h1,{id:`designconstructors-class`,children:`DesignConstructors Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignConstructors`}),` class serves as a high-level orchestrator for managing all component constructors within the design system. It handles bulk operations, such as updating all existing constructors at once, and manages the consolidation of component styles into the global library exports.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bulk Lifecycle Management`}),` — Can trigger updates for all components in the `,c.jsx(t.code,{children:`constructors`}),` directory or target a specific one.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Management`}),` — Automatically clears property caches before starting the generation process to ensure data freshity.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Style Consolidation`}),` — Scans all components and generates a centralized SCSS entry point for the global library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Directory Discovery`}),` — Automatically identifies all component constructors located in the system's source path.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`To initialize the manager, use the constructor. If a name is provided, operations will be restricted to that specific component.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Optional unique identifier of a component to process.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignConstructors } from '@dxtmisha/scripts/ui'

// Manager for all constructors
const manager = new DesignConstructors()
manager.make()

// Manager for a specific component
const buttonManager = new DesignConstructors('button')
buttonManager.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Starts the generation or update process for one or all identified constructors and refreshes global styles.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponents(): string[]`}),` — Returns a list of all component identifiers found in the constructors directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentsStyle(): string[]`}),` — Returns an array of SCSS `,c.jsx(t.code,{children:`@forward`}),` statements for all registered components.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`global-style-generation`,children:`Global Style Generation`}),`
`,c.jsxs(t.p,{children:[`One of the primary responsibilities of this class is maintaining the `,c.jsx(t.code,{children:`style.scss`}),` file in the library root. The `,c.jsx(t.code,{children:`makeStyle()`}),` method performs the following:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scanning`}),`: It retrieves a list of all components via `,c.jsx(t.code,{children:`getComponents()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Mapping`}),`: It constructs `,c.jsx(t.code,{children:`@forward`}),` rules pointing to each component's individual style file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Writing`}),`: It writes these rules into the centralized `,c.jsx(t.code,{children:`packages/library/style.scss`}),` file, ensuring that the entire design system's styles are accessible through a single import.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`execution-workflow`,children:`Execution Workflow`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is called, the class follows this sequence:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cleanup`}),`: It clears the `,c.jsx(t.code,{children:`PropertiesCache`}),` to prevent stale data from affecting the output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Delegation`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`If a `,c.jsx(t.code,{children:`name`}),` was provided during initialization, it creates a new `,c.jsx(t.code,{children:`DesignConstructor`}),` for that component and calls its `,c.jsx(t.code,{children:`make()`}),` method.`]}),`
`,c.jsxs(t.li,{children:[`If no `,c.jsx(t.code,{children:`name`}),` was provided, it iterates through all discovered components, creating a `,c.jsx(t.code,{children:`DesignConstructor`}),` for each and triggering their updates.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consolidation`}),`: Finally, it calls `,c.jsx(t.code,{children:`makeStyle()`}),` to synchronize the global style exports with the current component list.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};