import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToDrag - Branch Relocation Transformer`}),`
`,c.jsx(t.h1,{id:`propertiestodrag-class`,children:`PropertiesToDrag Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToDrag`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToDrag`}),` class manages the translation and relocation of properties from one branch of the design token tree to another based on the `,c.jsx(t.code,{children:`drag`}),` directive. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Relocation Rules`}),` — Relocates property elements according to paths defined in `,c.jsx(t.code,{children:`drag`}),` properties (using `,c.jsx(t.code,{children:`.`}),` or `,c.jsx(t.code,{children:`..`}),` relative path segments).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Target Synthesizing`}),` — Automatically creates target directories and structures using `,c.jsx(t.code,{children:`dragSetting`}),` definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Atomic Value Moving`}),` — Merges values into the target elements while safely removing them from their source positions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the relocated property tree to the `,c.jsx(t.code,{children:`007-03-drag`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDrag(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`relocation-operations`,children:`Relocation Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to start reading and translating the property branches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDragSetting(property: PropertyItemsItem): Record<string, PropertyItem> | undefined`}),` — Evaluates `,c.jsx(t.code,{children:`dragSetting`}),` configuration to fetch the template properties representing target locations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(properties?: PropertyItemsItem): void`}),` — Recursively traverses the property tree to locate and process nodes targeted by `,c.jsx(t.code,{children:`drag`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`drag(parents: PropertyItemsParent[], item: PropertyItem, setting: Record<string, PropertyItem>): PropertyItem | undefined`}),` — Performs path lookup (`,c.jsx(t.code,{children:`.`}),` for root, `,c.jsx(t.code,{children:`..`}),` for parent) to determine the exact destination node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGo(item: PropertyItem, itemDrag: PropertyItem): boolean`}),` — Copies properties and values from the source element to the destination element.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};