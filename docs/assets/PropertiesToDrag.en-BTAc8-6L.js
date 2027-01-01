import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToDrag - Branch Relocation Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestodrag-class`,children:`PropertiesToDrag Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToDrag`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToDrag`}),` class manages the translation and relocation of properties from one branch of the design token tree to another based on the `,c.jsx(n.code,{children:`drag`}),` directive. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Relocation Rules`}),` — Relocates property elements according to paths defined in `,c.jsx(n.code,{children:`drag`}),` properties (using `,c.jsx(n.code,{children:`.`}),` or `,c.jsx(n.code,{children:`..`}),` relative path segments).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Target Synthesizing`}),` — Automatically creates target directories and structures using `,c.jsx(n.code,{children:`dragSetting`}),` definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Atomic Value Moving`}),` — Merges values into the target elements while safely removing them from their source positions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the relocated property tree to the `,c.jsx(n.code,{children:`007-03-drag`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDrag(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`relocation-operations`,children:`Relocation Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to start reading and translating the property branches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDragSetting(property: PropertyItemsItem): Record<string, PropertyItem> | undefined`}),` — Evaluates `,c.jsx(n.code,{children:`dragSetting`}),` configuration to fetch the template properties representing target locations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(properties?: PropertyItemsItem): void`}),` — Recursively traverses the property tree to locate and process nodes targeted by `,c.jsx(n.code,{children:`drag`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`drag(parents: PropertyItemsParent[], item: PropertyItem, setting: Record<string, PropertyItem>): PropertyItem | undefined`}),` — Performs path lookup (`,c.jsx(n.code,{children:`.`}),` for root, `,c.jsx(n.code,{children:`..`}),` for parent) to determine the exact destination node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGo(item: PropertyItem, itemDrag: PropertyItem): boolean`}),` — Copies properties and values from the source element to the destination element.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};